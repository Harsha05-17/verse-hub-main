from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
import sqlite3
import datetime

app = Flask(__name__)
import os
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'super-secret-key')
# Optionally load Supabase credentials for future use
SUPABASE_URL = os.environ.get('SUPABASE_URL')
SUPABASE_KEY = os.environ.get('SUPABASE_KEY')
CORS(app)
jwt = JWTManager(app)

# --- Supabase Client Setup ---
from supabase import create_client, Client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# --- Example Supabase Endpoint ---
@app.route('/api/supabase-demo', methods=['GET'])
def supabase_demo():
    # Example: Fetch all rows from a table named 'faculty'
    try:
        response = supabase.table('faculty').select('*').execute()
        return jsonify(response.data), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# --- Database Setup ---
def get_db():
    conn = sqlite3.connect('facultyverse.db')
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()
    # Users table
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT
    )''')
    # Attendance table
    c.execute('''CREATE TABLE IF NOT EXISTS attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        date TEXT,
        status TEXT,
        check_in TEXT,
        check_out TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )''')
    # Feedback table
    c.execute('''CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        comment TEXT,
        rating INTEGER,
        FOREIGN KEY(user_id) REFERENCES users(id)
    )''')
    # Add more tables as needed (mentorship, performance, recruitment, research, settings)
    conn.commit()
    conn.close()

init_db()

# --- Auth Endpoints ---
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    conn = get_db()
    user = conn.execute('SELECT * FROM users WHERE email=? AND password=?', (email, password)).fetchone()
    if user:
        access_token = create_access_token(identity={'id': user['id'], 'role': user['role'], 'name': user['name'], 'email': user['email']})
        return jsonify(access_token=access_token, user=dict(user)), 200
    return jsonify({'msg': 'Invalid credentials'}), 401

# --- User Registration (for demo) ---
@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'faculty')
    conn = get_db()
    try:
        conn.execute('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', (name, email, password, role))
        conn.commit()
        return jsonify({'msg': 'User registered successfully'}), 201
    except sqlite3.IntegrityError:
        return jsonify({'msg': 'Email already exists'}), 400

# --- Attendance Endpoints ---
@app.route('/api/attendance', methods=['GET'])
@jwt_required()
def get_attendance():
    user = get_jwt_identity()
    conn = get_db()
    rows = conn.execute('SELECT * FROM attendance WHERE user_id=?', (user['id'],)).fetchall()
    return jsonify([dict(row) for row in rows])

@app.route('/api/attendance', methods=['POST'])
@jwt_required()
def mark_attendance():
    user = get_jwt_identity()
    data = request.json
    date = data.get('date', datetime.date.today().isoformat())
    status = data.get('status', 'present')
    check_in = data.get('check_in', '')
    check_out = data.get('check_out', '')
    conn = get_db()
    conn.execute('INSERT INTO attendance (user_id, date, status, check_in, check_out) VALUES (?, ?, ?, ?, ?)', (user['id'], date, status, check_in, check_out))
    conn.commit()
    return jsonify({'msg': 'Attendance marked'}), 201

# --- Feedback Endpoints ---
@app.route('/api/feedback', methods=['GET'])
@jwt_required()
def get_feedback():
    user = get_jwt_identity()
    conn = get_db()
    rows = conn.execute('SELECT * FROM feedback WHERE user_id=?', (user['id'],)).fetchall()
    return jsonify([dict(row) for row in rows])

@app.route('/api/feedback', methods=['POST'])
@jwt_required()
def add_feedback():
    user = get_jwt_identity()
    data = request.json
    comment = data.get('comment')
    rating = data.get('rating', 5)
    conn = get_db()
    conn.execute('INSERT INTO feedback (user_id, comment, rating) VALUES (?, ?, ?)', (user['id'], comment, rating))
    conn.commit()
    return jsonify({'msg': 'Feedback added'}), 201

# --- Faculty Directory ---
@app.route('/api/faculty', methods=['GET'])
@jwt_required()
def get_faculty():
    conn = get_db()
    rows = conn.execute('SELECT id, name, email, role FROM users WHERE role="faculty"').fetchall()
    return jsonify([dict(row) for row in rows])

# --- More endpoints for mentorship, performance, recruitment, research, settings can be added similarly ---

if __name__ == '__main__':
    app.run(debug=True)
