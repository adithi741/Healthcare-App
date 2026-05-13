from flask import Blueprint, request, jsonify
from models.db import get_db_connection
from flask_mail import Message
from extensions import mail

appointment_bp = Blueprint('appointments', __name__)

@appointment_bp.route('/book', methods=['POST'])
def book_appointment():

    data = request.json

    doctor = data['doctor']
    date = data['date']
    slot = data['slot']

    conn = get_db_connection()

    existing_appointment = conn.execute(
        '''
        SELECT * FROM appointments
        WHERE doctor = ?
        AND date = ?
        AND slot = ?
        ''',
        (doctor, date, slot)
    ).fetchone()

    if existing_appointment:

        conn.close()

        return jsonify({
            'error': 'Slot already booked'
        }), 400

    conn.execute(
        '''
        INSERT INTO appointments
        (doctor, date, slot)
        VALUES (?, ?, ?)
        ''',
        (doctor, date, slot)
    )

    conn.commit()
    conn.close()

    msg = Message(

    'Appointment Confirmation',

    sender='adithiraskonda4@gmail.com',

    recipients=['adithiraskonda4@gmail.com']
    )

    msg.body = f'''

    Your appointment has been booked successfully.

    Doctor: {doctor}
    Date: {date}
    Slot: {slot}

    Thank you for using Healthcare App.
    '''

    mail.send(msg)

    
    return jsonify({
        'message': 'Appointment Booked Successfully'
    })

@appointment_bp.route('/all', methods=['GET'])
def get_appointments():

    conn = get_db_connection()

    appointments = conn.execute(
        'SELECT * FROM appointments'
    ).fetchall()

    conn.close()

    appointment_list = []

    for appointment in appointments:

        appointment_list.append({
            'id': appointment['id'],
            'doctor': appointment['doctor'],
            'date': appointment['date'],
            'slot': appointment['slot']
        })

    return jsonify(appointment_list)

@appointment_bp.route('/delete/<int:id>', methods=['DELETE'])
def delete_appointment(id):

    conn = get_db_connection()

    conn.execute(
        'DELETE FROM appointments WHERE id = ?',
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        'message': 'Appointment cancelled successfully'
    })

