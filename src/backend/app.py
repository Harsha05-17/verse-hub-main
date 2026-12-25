"""Minimal Flask API for the Verse Hub demonstration project."""
from contextlib import contextmanager
from datetime import date, timedelta
import os
from pathlib import Path
import re
import sqlite3

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    get_jwt_identity,
    jwt_required,
)
from werkzeug.security import check_password_hash, generate_password_hash


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
ALLOWED_ATTENDANCE_STATUSES = {"present", "absent", "late", "leave"}
MAX_COMMENT_LENGTH = 2000


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.update(
        JWT_ACCESS_TOKEN_EXPIRES=timedelta(minutes=15),
        DATABASE_PATH=os.environ.get(
            "DATABASE_PATH", str(Path(__file__).with_name("facultyverse.db"))
        ),
    )
    if test_config:
        app.config.update(test_config)

    jwt_secret = app.config.get("JWT_SECRET_KEY") or os.environ.get("JWT_SECRET_KEY")
    if not jwt_secret and not app.config.get("TESTING"):
        raise RuntimeError(
            "JWT_SECRET_KEY must be set to a securely generated value before startup."
        )
    app.config["JWT_SECRET_KEY"] = jwt_secret or "test-only-secret-not-for-deployment"

    configured_origins = app.config.get("CORS_ORIGINS")
    if configured_origins is None:
        configured_origins = [
            item.strip()
            for item in os.environ.get(
                "CORS_ORIGINS", "http://localhost:5173"
            ).split(",")
            if item.strip()
        ]
    CORS(app, resources={r"/api/*": {"origins": configured_origins}})
    JWTManager(app)

    Path(app.config["DATABASE_PATH"]).parent.mkdir(parents=True, exist_ok=True)

    def connect_db():
        connection = sqlite3.connect(app.config["DATABASE_PATH"])
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA foreign_keys = ON")
        return connection

    @contextmanager
    def database():
        connection = connect_db()
        try:
            yield connection
            connection.commit()
        except Exception:
            connection.rollback()
            raise
        finally:
            connection.close()

    def initialize_database():
        with database() as connection:
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    password_hash TEXT,
                    role TEXT NOT NULL DEFAULT 'faculty'
                )
                """
            )
            user_columns = {
                row["name"]
                for row in connection.execute("PRAGMA table_info(users)").fetchall()
            }
            if "password_hash" not in user_columns:
                connection.execute("ALTER TABLE users ADD COLUMN password_hash TEXT")
                user_columns.add("password_hash")

            # Migrate the legacy plaintext password column once, then blank it.
            if "password" in user_columns:
                legacy_rows = connection.execute(
                    """
                    SELECT id, password FROM users
                    WHERE (password_hash IS NULL OR password_hash = '')
                      AND password IS NOT NULL AND password != ''
                    """
                ).fetchall()
                for row in legacy_rows:
                    connection.execute(
                        "UPDATE users SET password_hash = ?, password = '' WHERE id = ?",
                        (generate_password_hash(row["password"]), row["id"]),
                    )

            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS attendance (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id INTEGER NOT NULL,
                    date TEXT NOT NULL,
                    status TEXT NOT NULL,
                    check_in TEXT,
                    check_out TEXT,
                    FOREIGN KEY(user_id) REFERENCES users(id)
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS feedback (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id INTEGER NOT NULL,
                    comment TEXT NOT NULL,
                    rating INTEGER NOT NULL,
                    FOREIGN KEY(user_id) REFERENCES users(id)
                )
                """
            )

    initialize_database()

    def json_body():
        body = request.get_json(silent=True)
        return body if isinstance(body, dict) else {}

    def public_user(row):
        return {
            "id": row["id"],
            "name": row["name"],
            "email": row["email"],
            "role": row["role"],
        }

    def current_user_id():
        try:
            return int(get_jwt_identity())
        except (TypeError, ValueError):
            return None

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"}), 200

    @app.post("/api/register")
    def register():
        data = json_body()
        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        if not isinstance(name, str) or not name.strip() or len(name.strip()) > 120:
            return jsonify({"error": "A valid name is required."}), 400
        if not isinstance(email, str) or not EMAIL_RE.fullmatch(email.strip()):
            return jsonify({"error": "A valid email address is required."}), 400
        if not isinstance(password, str) or not 12 <= len(password) <= 256:
            return jsonify({"error": "Password must contain 12 to 256 characters."}), 400

        password_hash = generate_password_hash(password)
        try:
            with database() as connection:
                columns = {
                    row["name"]
                    for row in connection.execute("PRAGMA table_info(users)").fetchall()
                }
                if "password" in columns:
                    cursor = connection.execute(
                        """
                        INSERT INTO users (name, email, password, password_hash, role)
                        VALUES (?, ?, '', ?, 'faculty')
                        """,
                        (name.strip(), email.strip().lower(), password_hash),
                    )
                else:
                    cursor = connection.execute(
                        """
                        INSERT INTO users (name, email, password_hash, role)
                        VALUES (?, ?, ?, 'faculty')
                        """,
                        (name.strip(), email.strip().lower(), password_hash),
                    )
                user_id = cursor.lastrowid
        except sqlite3.IntegrityError:
            return jsonify({"error": "An account with that email already exists."}), 409

        return jsonify({"message": "Account created.", "user_id": user_id}), 201

    @app.post("/api/login")
    def login():
        data = json_body()
        email = data.get("email")
        password = data.get("password")
        if not isinstance(email, str) or not isinstance(password, str):
            return jsonify({"error": "Email and password are required."}), 400

        with database() as connection:
            user = connection.execute(
                "SELECT id, name, email, role, password_hash FROM users WHERE email = ?",
                (email.strip().lower(),),
            ).fetchone()

        if not user or not user["password_hash"] or not check_password_hash(
            user["password_hash"], password
        ):
            return jsonify({"error": "Invalid email or password."}), 401

        token = create_access_token(identity=str(user["id"]))
        return jsonify({"access_token": token, "user": public_user(user)}), 200

    @app.get("/api/attendance")
    @jwt_required()
    def get_attendance():
        user_id = current_user_id()
        if user_id is None:
            return jsonify({"error": "Invalid authentication token."}), 401
        with database() as connection:
            rows = connection.execute(
                """
                SELECT id, date, status, check_in, check_out
                FROM attendance WHERE user_id = ? ORDER BY date DESC, id DESC
                """,
                (user_id,),
            ).fetchall()
        return jsonify([dict(row) for row in rows]), 200

    @app.post("/api/attendance")
    @jwt_required()
    def mark_attendance():
        user_id = current_user_id()
        if user_id is None:
            return jsonify({"error": "Invalid authentication token."}), 401
        data = json_body()
        attendance_date = data.get("date", date.today().isoformat())
        status = data.get("status", "present")
        check_in = data.get("check_in")
        check_out = data.get("check_out")

        try:
            if not isinstance(attendance_date, str):
                raise ValueError
            date.fromisoformat(attendance_date)
        except ValueError:
            return jsonify({"error": "date must be an ISO-8601 calendar date."}), 400
        if not isinstance(status, str) or status not in ALLOWED_ATTENDANCE_STATUSES:
            return jsonify({"error": "Unsupported attendance status."}), 400
        if any(
            value is not None and (not isinstance(value, str) or len(value) > 32)
            for value in (check_in, check_out)
        ):
            return jsonify({"error": "Check-in and check-out must be short strings."}), 400

        with database() as connection:
            connection.execute(
                """
                INSERT INTO attendance (user_id, date, status, check_in, check_out)
                VALUES (?, ?, ?, ?, ?)
                """,
                (user_id, attendance_date, status, check_in, check_out),
            )
        return jsonify({"message": "Attendance recorded."}), 201

    @app.get("/api/feedback")
    @jwt_required()
    def get_feedback():
        user_id = current_user_id()
        if user_id is None:
            return jsonify({"error": "Invalid authentication token."}), 401
        with database() as connection:
            rows = connection.execute(
                """
                SELECT id, comment, rating FROM feedback
                WHERE user_id = ? ORDER BY id DESC
                """,
                (user_id,),
            ).fetchall()
        return jsonify([dict(row) for row in rows]), 200

    @app.post("/api/feedback")
    @jwt_required()
    def add_feedback():
        user_id = current_user_id()
        if user_id is None:
            return jsonify({"error": "Invalid authentication token."}), 401
        data = json_body()
        comment = data.get("comment")
        rating = data.get("rating", 5)
        if (
            not isinstance(comment, str)
            or not comment.strip()
            or len(comment) > MAX_COMMENT_LENGTH
        ):
            return jsonify({"error": "Comment must contain 1 to 2000 characters."}), 400
        if type(rating) is not int or not 1 <= rating <= 5:
            return jsonify({"error": "Rating must be an integer from 1 to 5."}), 400
        with database() as connection:
            connection.execute(
                "INSERT INTO feedback (user_id, comment, rating) VALUES (?, ?, ?)",
                (user_id, comment.strip(), rating),
            )
        return jsonify({"message": "Feedback recorded."}), 201

    @app.get("/api/faculty")
    @jwt_required()
    def get_faculty():
        with database() as connection:
            rows = connection.execute(
                "SELECT id, name, email, role FROM users WHERE role = ? ORDER BY name",
                ("faculty",),
            ).fetchall()
        return jsonify([public_user(row) for row in rows]), 200

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", "5000")), debug=False)
