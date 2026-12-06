from flask import Blueprint, jsonify
import yaml
import os
from functools import lru_cache

api_bp = Blueprint('api', __name__)

# Cache the YAML data loading
@lru_cache(maxsize=1)
def load_portfolio_data():
    """Load and cache the portfolio data from YAML file"""
    yaml_path = os.path.join('static', 'data.yaml')
    with open(yaml_path, 'r', encoding='utf-8') as f:
        return yaml.safe_load(f)

@api_bp.route('/about', methods=['GET'])
def get_about():
    """Get About Me section"""
    try:
        data = load_portfolio_data()
        return jsonify({
            'success': True,
            'data': {
                'about': data['profile'].get('About_Me', '')
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api_bp.route('/education', methods=['GET'])
def get_education():
    """Get Education section"""
    try:
        data = load_portfolio_data()
        return jsonify({
            'success': True,
            'data': {
                'education': data['profile'].get('Education', [])
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api_bp.route('/experience', methods=['GET'])
def get_experience():
    """Get Professional Experience section"""
    try:
        data = load_portfolio_data()
        return jsonify({
            'success': True,
            'data': {
                'experience': data['profile'].get('Professional_Experience', [])
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api_bp.route('/projects', methods=['GET'])
def get_projects():
    """Get Personal Projects section"""
    try:
        data = load_portfolio_data()
        return jsonify({
            'success': True,
            'data': {
                'projects': data['profile'].get('Personal_Projects', [])
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api_bp.route('/hobbies', methods=['GET'])
def get_hobbies():
    """Get Hobbies section"""
    try:
        data = load_portfolio_data()
        return jsonify({
            'success': True,
            'data': {
                'hobbies': data['profile'].get('Hobbies', [])
            }
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api_bp.route('/all', methods=['GET'])
def get_all():
    """Get all portfolio data"""
    try:
        data = load_portfolio_data()
        return jsonify({
            'success': True,
            'data': data['profile']
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500