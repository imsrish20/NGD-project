import redis
import json
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import Config

class RedisHandler:
    def __init__(self):
        try:
            self.client = redis.Redis(
                host=Config.REDIS_HOST,
                port=Config.REDIS_PORT,
                decode_responses=True
            )
            self.client.ping()
            print("✓ Redis connected successfully")
        except Exception as e:
            print(f"✗ Redis connection failed: {e}")

    def cache_patient(self, patient_id, data, ttl=300):
        key = f"patient:{patient_id}"
        try:
            self.client.setex(key, ttl, json.dumps(data))
            return True
        except Exception as e:
            print(f"Error caching patient: {e}")
            return False

    def get_cached_patient(self, patient_id):
        key = f"patient:{patient_id}"
        try:
            cached = self.client.get(key)
            return json.loads(cached) if cached else None
        except Exception as e:
            print(f"Error retrieving cached patient: {e}")
            return None

    def set_session(self, session_id, user_data, ttl=1800):
        key = f"session:{session_id}"
        try:
            self.client.setex(key, ttl, json.dumps(user_data))
            return True
        except Exception as e:
            print(f"Error setting session: {e}")
            return False

    def get_session(self, session_id):
        key = f"session:{session_id}"
        try:
            session_data = self.client.get(key)
            return json.loads(session_data) if session_data else None
        except Exception as e:
            print(f"Error retrieving session: {e}")
            return None

    def increment_appointment_count(self, doctor_id):
        key = f"appointments:doctor:{doctor_id}"
        try:
            return self.client.incr(key)
        except Exception as e:
            print(f"Error incrementing appointment count: {e}")
            return 0

    def get_appointment_count(self, doctor_id):
        key = f"appointments:doctor:{doctor_id}"
        try:
            count = self.client.get(key)
            return int(count) if count else 0
        except Exception as e:
            print(f"Error getting appointment count: {e}")
            return 0

    def cache_vital_signs(self, patient_id, vitals, ttl=600):
        key = f"vitals:{patient_id}"
        try:
            self.client.setex(key, ttl, json.dumps(vitals))
            return True
        except Exception as e:
            print(f"Error caching vital signs: {e}")
            return False

    def get_cached_vital_signs(self, patient_id):
        key = f"vitals:{patient_id}"
        try:
            vitals = self.client.get(key)
            return json.loads(vitals) if vitals else None
        except Exception as e:
            print(f"Error retrieving cached vitals: {e}")
            return None

    def get_cache_status(self):
        try:
            all_keys = self.client.keys('*')
            status = []
            for key in all_keys:
                ttl = self.client.ttl(key)
                key_type = key.split(':')[0] if ':' in key else 'unknown'
                status.append({
                    'key': key,
                    'type': key_type,
                    'ttl': ttl
                })
            return status
        except Exception as e:
            print(f"Error getting cache status: {e}")
            return []

    def is_connected(self):
        try:
            self.client.ping()
            return True
        except:
            return False
