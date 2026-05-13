from flask import Blueprint, request, jsonify
from models.db import get_db_connection

auth_bp = Blueprint('auth', __name__)

# SIGNUP API

@auth_bp.route('/signup', methods=['POST'])
def signup():

    data = request.json

    name = data['name']
    email = data['email']
    password = data['password']
    role = data['role']

    conn = get_db_connection()

    existing_user = conn.execute(
        'SELECT * FROM users WHERE email = ?',
        (email,)
    ).fetchone()

    if existing_user:

        conn.close()

        return jsonify({
            'error': 'User already exists'
        }), 400

    conn.execute(
        '''
        INSERT INTO users (name, email, password, role)
        VALUES (?, ?, ?, ?)
        ''',
        (name, email, password,role)
    )

    conn.commit()
    conn.close()

    return jsonify({
        'message': 'Signup successful'
    })


# LOGIN API

@auth_bp.route('/login', methods=['POST'])
def login():

    data = request.json

    email = data['email']
    password = data['password']

    conn = get_db_connection()

    user = conn.execute(
        '''
        SELECT * FROM users
        WHERE email = ?
        AND password = ?
        ''',
        (email, password)
    ).fetchone()

    conn.close()

    if user:

        return jsonify({
            'message': 'Login successful',
            'role' : user['role']
        })

    return jsonify({
        'error': 'Invalid email or password'
    }), 401