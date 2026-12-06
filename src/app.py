from flask import Flask, send_from_directory
from api.routes import api_bp
import os

def create_app():
    app = Flask(__name__,
                static_folder='static',
                template_folder='templates')
    # Register API blueprint
    app.register_blueprint(api_bp, url_prefix='/api')

    @app.route('/')
    def index():
        return send_from_directory(os.path.join(app.static_folder, 'dist'), 'index.html')
    
    @app.after_request
    def security_headers(resp):
        resp.headers.setdefault('X-Content-Type-Options', 'nosniff')
        resp.headers.setdefault('Referrer-Policy', 'strict-origin-when-cross-origin')
        resp.headers.setdefault('X-Frame-Options', 'DENY')
        return resp

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, host='0.0.0.0', port=5000)
else:
    guni_app = create_app()