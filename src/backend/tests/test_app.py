import os
import sqlite3

import pytest
from werkzeug.security import check_password_hash

os.environ.setdefault("JWT_SECRET_KEY", "test-only-secret-for-importing-tests")
from app import create_app


@pytest.fixture()
def app(tmp_path):
    return create_app(
        {
            "TESTING": True,
            "JWT_SECRET_KEY": "unit-test-secret-that-is-not-for-production",
            "DATABASE_PATH": str(tmp_path / "test.sqlite3"),
            "CORS_ORIGINS": ["http://localhost:5173"],
        }
    )


@pytest.fixture()
def client(app):
    return app.test_client()


def register(client, email="person@example.com", password="correct-horse-battery"):
    return client.post(
        "/api/register",
        json={"name": "Test User", "email": email, "password": password, "role": "admin"},
    )


def login(client, email="person@example.com", password="correct-horse-battery"):
    return client.post("/api/login", json={"email": email, "password": password})


def auth_headers(client, email="person@example.com"):
    token = login(client, email=email).get_json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_health_endpoint(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.get_json() == {"status": "ok"}


def test_registration_hashes_password_and_ignores_client_role(app, client):
    response = register(client)
    assert response.status_code == 201
    with sqlite3.connect(app.config["DATABASE_PATH"]) as connection:
        password_hash, role = connection.execute(
            "SELECT password_hash, role FROM users WHERE email = ?",
            ("person@example.com",),
        ).fetchone()
    assert password_hash != "correct-horse-battery"
    assert check_password_hash(password_hash, "correct-horse-battery")
    assert role == "faculty"


@pytest.mark.parametrize(
    "payload",
    [
        {},
        {"name": "Test", "email": "not-an-email", "password": "long-enough-password"},
        {"name": "Test", "email": "person@example.com", "password": "short"},
    ],
)
def test_registration_rejects_invalid_input(client, payload):
    assert client.post("/api/register", json=payload).status_code == 400


def test_duplicate_registration_is_conflict(client):
    assert register(client).status_code == 201
    assert register(client).status_code == 409


def test_login_returns_only_public_user_fields(client):
    assert register(client).status_code == 201
    response = login(client)
    assert response.status_code == 200
    assert set(response.get_json()["user"]) == {"id", "name", "email", "role"}
    assert "password" not in response.get_json()["user"]
    assert "password_hash" not in response.get_json()["user"]


def test_login_rejects_wrong_password(client):
    assert register(client).status_code == 201
    assert login(client, password="wrong-password-value").status_code == 401


def test_attendance_requires_authentication(client):
    assert client.get("/api/attendance").status_code == 401


def test_attendance_is_scoped_to_authenticated_user(client):
    assert register(client).status_code == 201
    headers = auth_headers(client)
    response = client.post(
        "/api/attendance",
        json={"date": "2026-12-25", "status": "present"},
        headers=headers,
    )
    assert response.status_code == 201
    records = client.get("/api/attendance", headers=headers).get_json()
    assert len(records) == 1
    assert records[0]["status"] == "present"
    assert "user_id" not in records[0]


def test_attendance_rejects_invalid_status_and_date(client):
    assert register(client).status_code == 201
    headers = auth_headers(client)
    invalid_status = client.post(
        "/api/attendance", json={"status": "admin"}, headers=headers
    )
    invalid_date = client.post(
        "/api/attendance", json={"date": "not-a-date"}, headers=headers
    )
    assert invalid_status.status_code == 400
    assert invalid_date.status_code == 400


def test_feedback_validates_rating_and_comment(client):
    assert register(client).status_code == 201
    headers = auth_headers(client)
    invalid = client.post(
        "/api/feedback", json={"comment": "Good", "rating": 9}, headers=headers
    )
    valid = client.post(
        "/api/feedback", json={"comment": "Useful prototype", "rating": 5}, headers=headers
    )
    assert invalid.status_code == 400
    assert valid.status_code == 201
    assert client.get("/api/feedback", headers=headers).get_json()[0]["rating"] == 5


def test_legacy_plaintext_passwords_are_migrated(tmp_path):
    database_path = tmp_path / "legacy.sqlite3"
    with sqlite3.connect(database_path) as connection:
        connection.execute(
            """
            CREATE TABLE users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                email TEXT UNIQUE,
                password TEXT,
                role TEXT
            )
            """
        )
        connection.execute(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
            ("Legacy User", "legacy@example.com", "legacy-password-123", "faculty"),
        )

    app = create_app(
        {
            "TESTING": True,
            "JWT_SECRET_KEY": "unit-test-secret-that-is-not-for-production",
            "DATABASE_PATH": str(database_path),
        }
    )
    client = app.test_client()
    response = login(
        client, email="legacy@example.com", password="legacy-password-123"
    )
    assert response.status_code == 200
    with sqlite3.connect(database_path) as connection:
        plaintext, password_hash = connection.execute(
            "SELECT password, password_hash FROM users WHERE email = ?",
            ("legacy@example.com",),
        ).fetchone()
    assert plaintext == ""
    assert check_password_hash(password_hash, "legacy-password-123")


def test_attendance_and_feedback_are_isolated_between_users(client):
    assert register(client, email="alice@example.com").status_code == 201
    alice_headers = auth_headers(client, email="alice@example.com")
    assert client.post(
        "/api/attendance",
        json={"date": "2026-12-25", "status": "present"},
        headers=alice_headers,
    ).status_code == 201
    assert client.post(
        "/api/feedback",
        json={"comment": "Alice private feedback", "rating": 5},
        headers=alice_headers,
    ).status_code == 201

    assert register(client, email="bob@example.com").status_code == 201
    bob_headers = auth_headers(client, email="bob@example.com")
    assert client.get("/api/attendance", headers=bob_headers).get_json() == []
    assert client.get("/api/feedback", headers=bob_headers).get_json() == []

    assert client.post(
        "/api/feedback",
        json={"comment": "Bob feedback", "rating": 4},
        headers=bob_headers,
    ).status_code == 201
    bob_feedback = client.get("/api/feedback", headers=bob_headers).get_json()
    alice_feedback = client.get("/api/feedback", headers=alice_headers).get_json()
    assert [item["comment"] for item in bob_feedback] == ["Bob feedback"]
    assert [item["comment"] for item in alice_feedback] == ["Alice private feedback"]


def test_feedback_endpoints_require_authentication(client):
    assert client.get("/api/feedback").status_code == 401
    assert client.post(
        "/api/feedback", json={"comment": "Unauthenticated", "rating": 5}
    ).status_code == 401


def test_production_startup_requires_a_jwt_secret(tmp_path, monkeypatch):
    monkeypatch.delenv("JWT_SECRET_KEY", raising=False)
    with pytest.raises(RuntimeError, match="JWT_SECRET_KEY must be set"):
        create_app(
            {
                "TESTING": False,
                "DATABASE_PATH": str(tmp_path / "production.sqlite3"),
            }
        )


def test_cors_allows_only_configured_origin(client):
    allowed = client.get(
        "/api/health", headers={"Origin": "http://localhost:5173"}
    )
    blocked = client.get(
        "/api/health", headers={"Origin": "https://untrusted.example"}
    )
    assert allowed.headers.get("Access-Control-Allow-Origin") == "http://localhost:5173"
    assert "Access-Control-Allow-Origin" not in blocked.headers
