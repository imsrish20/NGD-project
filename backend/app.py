from flask import Flask, jsonify, request
from flask_cors import CORS
from database.mongodb_handler import MongoDBHandler
from database.redis_handler import RedisHandler
from database.cassandra_handler import CassandraHandler
from database.neo4j_handler import Neo4jHandler
from config import Config

app = Flask(__name__)
CORS(app)

mongo_handler = MongoDBHandler()
redis_handler = RedisHandler()
cassandra_handler = CassandraHandler()
neo4j_handler = Neo4jHandler()

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'databases': {
            'mongodb': {'connected': mongo_handler.is_connected()},
            'redis': {'connected': redis_handler.is_connected()},
            'cassandra': {'connected': cassandra_handler.is_connected()},
            'neo4j': {'connected': neo4j_handler.is_connected()}
        }
    })

@app.route('/api/patients', methods=['GET'])
def get_patients():
    try:
        patients = mongo_handler.get_all_patients()
        return jsonify({
            'success': True,
            'source': 'MongoDB',
            'count': len(patients),
            'patients': patients
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/patients/<patient_id>', methods=['GET'])
def get_patient(patient_id):
    try:
        cached = redis_handler.get_cached_patient(patient_id)
        if cached:
            return jsonify({
                'success': True,
                'source': 'Redis Cache',
                'cache_hit': True,
                'patient': cached
            })

        patient = mongo_handler.get_patient_by_id(patient_id)
        if patient:
            redis_handler.cache_patient(patient_id, patient, ttl=300)
            return jsonify({
                'success': True,
                'source': 'MongoDB',
                'cache_hit': False,
                'patient': patient
            })

        return jsonify({'success': False, 'error': 'Patient not found'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/doctors', methods=['GET'])
def get_doctors():
    try:
        doctors = mongo_handler.get_all_doctors()
        return jsonify({
            'success': True,
            'source': 'MongoDB',
            'doctors': doctors
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/analytics/events', methods=['GET'])
def get_medical_events():
    try:
        limit = int(request.args.get('limit', 50))
        events = cassandra_handler.get_medical_events(limit)
        summary = cassandra_handler.get_analytics_summary()

        return jsonify({
            'success': True,
            'source': 'Cassandra',
            'summary': summary,
            'events': events
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/analytics/vitals/<patient_id>', methods=['GET'])
def get_patient_vitals(patient_id):
    try:
        cached_vitals = redis_handler.get_cached_vital_signs(patient_id)
        if cached_vitals:
            return jsonify({
                'success': True,
                'source': 'Redis Cache',
                'cache_hit': True,
                'vitals': cached_vitals
            })

        vitals = cassandra_handler.get_patient_vitals(patient_id)
        if vitals:
            redis_handler.cache_vital_signs(patient_id, vitals, ttl=600)

        return jsonify({
            'success': True,
            'source': 'Cassandra',
            'cache_hit': False,
            'vitals': vitals
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/recommendations/<patient_id>', methods=['GET'])
def get_recommendations(patient_id):
    try:
        recommendations = neo4j_handler.get_treatment_recommendations(patient_id)
        patient = mongo_handler.get_patient_by_id(patient_id)

        return jsonify({
            'success': True,
            'source': 'Neo4j + MongoDB',
            'patient_name': patient['name'] if patient else 'Unknown',
            'recommendations': recommendations
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/recommendations/similar/<patient_id>', methods=['GET'])
def get_similar_patients(patient_id):
    try:
        similar = neo4j_handler.get_similar_patients(patient_id)
        return jsonify({
            'success': True,
            'source': 'Neo4j',
            'similar_patients': similar
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/graph/patient/<patient_id>', methods=['GET'])
def get_patient_disease_network(patient_id):
    try:
        network = neo4j_handler.get_disease_network(patient_id)
        return jsonify({
            'success': True,
            'source': 'Neo4j',
            'network': network
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/graph/patients', methods=['GET'])
def get_all_patients_graph():
    try:
        patients = neo4j_handler.get_all_patients_graph()
        return jsonify({
            'success': True,
            'source': 'Neo4j',
            'patients': patients
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/cache/status', methods=['GET'])
def get_cache_status():
    try:
        status = redis_handler.get_cache_status()
        return jsonify({
            'success': True,
            'source': 'Redis',
            'cached_items': status
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    print("\n" + "="*60)
    print("🏥 Healthcare Patient Management System")
    print("="*60)
    print("\nStarting Flask API server...")
    print(f"Server running on http://localhost:{Config.FLASK_PORT}")
    print("\nDatabase Connections:")
    print("  MongoDB: Patient records and doctor information")
    print("  Redis: Caching and session management")
    print("  Cassandra: Medical events and vital signs analytics")
    print("  Neo4j: Treatment recommendations and patient relationships")
    print("\n" + "="*60 + "\n")

    app.run(debug=True, port=Config.FLASK_PORT, host='0.0.0.0')
