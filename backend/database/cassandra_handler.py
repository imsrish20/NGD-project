from cassandra.cluster import Cluster
from cassandra.auth import PlainTextAuthProvider
from datetime import datetime, date
from uuid import uuid4
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import Config

class CassandraHandler:
    def __init__(self):
        try:
            self.cluster = Cluster([Config.CASSANDRA_HOST])
            self.session = self.cluster.connect()
            self._init_keyspace()
            self._init_tables()
            self._init_sample_data()
            print("✓ Cassandra connected successfully")
        except Exception as e:
            print(f"✗ Cassandra connection failed: {e}")
            self.session = None

    def _init_keyspace(self):
        self.session.execute("""
            CREATE KEYSPACE IF NOT EXISTS healthcare
            WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}
        """)
        self.session.set_keyspace('healthcare')

    def _init_tables(self):
        self.session.execute("""
            CREATE TABLE IF NOT EXISTS medical_events (
                event_id UUID,
                patient_id TEXT,
                patient_name TEXT,
                event_type TEXT,
                diagnosis TEXT,
                treatment TEXT,
                doctor_id TEXT,
                doctor_name TEXT,
                event_date DATE,
                created_at TIMESTAMP,
                PRIMARY KEY ((event_date), created_at, event_id)
            ) WITH CLUSTERING ORDER BY (created_at DESC, event_id ASC)
        """)

        self.session.execute("""
            CREATE TABLE IF NOT EXISTS vital_signs (
                reading_id UUID,
                patient_id TEXT,
                patient_name TEXT,
                blood_pressure TEXT,
                heart_rate INT,
                temperature DECIMAL,
                oxygen_saturation INT,
                reading_date DATE,
                created_at TIMESTAMP,
                PRIMARY KEY ((patient_id, reading_date), created_at, reading_id)
            ) WITH CLUSTERING ORDER BY (created_at DESC, reading_id ASC)
        """)

    def _init_sample_data(self):
        count = self.session.execute("SELECT COUNT(*) FROM medical_events").one()[0]
        if count == 0:
            events = [
                {
                    'event_id': uuid4(),
                    'patient_id': 'patient_001',
                    'patient_name': 'John Smith',
                    'event_type': 'Checkup',
                    'diagnosis': 'Hypertension Management',
                    'treatment': 'Blood pressure medication adjusted',
                    'doctor_id': 'doctor_001',
                    'doctor_name': 'Dr. Sarah Chen',
                    'event_date': date(2025, 10, 10),
                    'created_at': datetime.now()
                },
                {
                    'event_id': uuid4(),
                    'patient_id': 'patient_002',
                    'patient_name': 'Emily Johnson',
                    'event_type': 'Emergency',
                    'diagnosis': 'Asthma Attack',
                    'treatment': 'Nebulizer treatment, prescribed inhaler',
                    'doctor_id': 'doctor_003',
                    'doctor_name': 'Dr. Lisa Anderson',
                    'event_date': date(2025, 10, 12),
                    'created_at': datetime.now()
                },
                {
                    'event_id': uuid4(),
                    'patient_id': 'patient_003',
                    'patient_name': 'Robert Williams',
                    'event_type': 'Follow-up',
                    'diagnosis': 'Heart Disease Monitoring',
                    'treatment': 'ECG performed, medication maintained',
                    'doctor_id': 'doctor_001',
                    'doctor_name': 'Dr. Sarah Chen',
                    'event_date': date(2025, 10, 8),
                    'created_at': datetime.now()
                },
                {
                    'event_id': uuid4(),
                    'patient_id': 'patient_004',
                    'patient_name': 'Maria Garcia',
                    'event_type': 'Checkup',
                    'diagnosis': 'Routine Physical Examination',
                    'treatment': 'All vitals normal, no issues found',
                    'doctor_id': 'doctor_002',
                    'doctor_name': 'Dr. Michael Brown',
                    'event_date': date(2025, 10, 15),
                    'created_at': datetime.now()
                },
                {
                    'event_id': uuid4(),
                    'patient_id': 'patient_001',
                    'patient_name': 'John Smith',
                    'event_type': 'Lab Test',
                    'diagnosis': 'Diabetes Monitoring',
                    'treatment': 'HbA1c test ordered',
                    'doctor_id': 'doctor_002',
                    'doctor_name': 'Dr. Michael Brown',
                    'event_date': date(2025, 10, 14),
                    'created_at': datetime.now()
                }
            ]

            query = """
                INSERT INTO medical_events
                (event_id, patient_id, patient_name, event_type, diagnosis, treatment,
                 doctor_id, doctor_name, event_date, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """
            for event in events:
                self.session.execute(query, tuple(event.values()))

        vitals_count = self.session.execute("SELECT COUNT(*) FROM vital_signs").one()[0]
        if vitals_count == 0:
            vitals = [
                {
                    'reading_id': uuid4(),
                    'patient_id': 'patient_001',
                    'patient_name': 'John Smith',
                    'blood_pressure': '140/90',
                    'heart_rate': 78,
                    'temperature': 98.6,
                    'oxygen_saturation': 97,
                    'reading_date': date(2025, 10, 10),
                    'created_at': datetime.now()
                },
                {
                    'reading_id': uuid4(),
                    'patient_id': 'patient_002',
                    'patient_name': 'Emily Johnson',
                    'blood_pressure': '120/80',
                    'heart_rate': 85,
                    'temperature': 99.1,
                    'oxygen_saturation': 94,
                    'reading_date': date(2025, 10, 12),
                    'created_at': datetime.now()
                },
                {
                    'reading_id': uuid4(),
                    'patient_id': 'patient_003',
                    'patient_name': 'Robert Williams',
                    'blood_pressure': '145/95',
                    'heart_rate': 72,
                    'temperature': 98.4,
                    'oxygen_saturation': 96,
                    'reading_date': date(2025, 10, 8),
                    'created_at': datetime.now()
                }
            ]

            query = """
                INSERT INTO vital_signs
                (reading_id, patient_id, patient_name, blood_pressure, heart_rate,
                 temperature, oxygen_saturation, reading_date, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """
            for vital in vitals:
                self.session.execute(query, tuple(vital.values()))

    def record_medical_event(self, event_data):
        if not self.session:
            return None

        query = """
            INSERT INTO medical_events
            (event_id, patient_id, patient_name, event_type, diagnosis, treatment,
             doctor_id, doctor_name, event_date, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """
        event_id = uuid4()
        self.session.execute(query, (
            event_id,
            event_data['patient_id'],
            event_data['patient_name'],
            event_data['event_type'],
            event_data['diagnosis'],
            event_data['treatment'],
            event_data['doctor_id'],
            event_data['doctor_name'],
            date.today(),
            datetime.now()
        ))
        return str(event_id)

    def get_medical_events(self, limit=50):
        if not self.session:
            return []

        query = "SELECT * FROM medical_events LIMIT ?"
        rows = self.session.execute(query, (limit,))
        events = []
        for row in rows:
            events.append({
                'event_id': str(row.event_id),
                'patient_id': row.patient_id,
                'patient_name': row.patient_name,
                'event_type': row.event_type,
                'diagnosis': row.diagnosis,
                'treatment': row.treatment,
                'doctor_id': row.doctor_id,
                'doctor_name': row.doctor_name,
                'event_date': row.event_date.isoformat(),
                'created_at': row.created_at.isoformat()
            })
        return events

    def get_patient_vitals(self, patient_id, limit=10):
        if not self.session:
            return []

        query = """
            SELECT * FROM vital_signs
            WHERE patient_id = ?
            LIMIT ?
        """
        rows = self.session.execute(query, (patient_id, limit))
        vitals = []
        for row in rows:
            vitals.append({
                'reading_id': str(row.reading_id),
                'patient_id': row.patient_id,
                'patient_name': row.patient_name,
                'blood_pressure': row.blood_pressure,
                'heart_rate': row.heart_rate,
                'temperature': float(row.temperature),
                'oxygen_saturation': row.oxygen_saturation,
                'reading_date': row.reading_date.isoformat(),
                'created_at': row.created_at.isoformat()
            })
        return vitals

    def get_analytics_summary(self):
        if not self.session:
            return {}

        total_events = self.session.execute("SELECT COUNT(*) FROM medical_events").one()[0]

        event_types = {}
        rows = self.session.execute("SELECT event_type FROM medical_events")
        for row in rows:
            event_type = row.event_type
            event_types[event_type] = event_types.get(event_type, 0) + 1

        return {
            'total_events': total_events,
            'event_types': event_types
        }

    def is_connected(self):
        try:
            if self.session:
                self.session.execute("SELECT now() FROM system.local")
                return True
            return False
        except:
            return False
