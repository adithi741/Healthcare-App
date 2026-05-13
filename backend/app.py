from flask import Flask
from flask_cors import CORS
from routes.appointment_routes import appointment_bp
from routes.auth_routes import auth_bp
from models.db import create_tables
from extensions import mail

app = Flask(__name__)
CORS(app)
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'adithiraskonda4@gmail.com'
app.config['MAIL_PASSWORD'] = 'qlig kmme ylhs jcqd'

mail.init_app(app)

create_tables()

app.register_blueprint(appointment_bp, url_prefix='/appointments')
app.register_blueprint(auth_bp, url_prefix='/auth')

@app.route('/')
def home():
    return {
        'message': 'Healthcare Backend Running'
    }

if __name__ == '__main__':
    app.run(debug=True)