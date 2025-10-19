from pymongo import MongoClient
from datetime import datetime
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import Config

class MongoDBHandler:
    def __init__(self):
        try:
            self.client = MongoClient(Config.MONGODB_URI)
            self.db = self.client[Config.MONGODB_DB]
            self.patients = self.db['patients']
            self.doctors = self.db['doctors']
            self.appointments = self.db['appointments']
            self._init_sample_data()
            print("✓ MongoDB connected successfully")
        except Exception as e:
            print(f"✗ MongoDB connection failed: {e}")

    def _init_sample_data(self):
        if self.patients.count_documents({}) == 0:
            sample_patients = [
                {
                    "_id": "patient_001",
                    "name": "John Smith",
                    "age": 45,
                    "gender": "Male",
                    "bloodType": "O+",
                    "allergies": ["Penicillin"],
                    "chronicConditions": ["Hypertension", "Diabetes Type 2"],
                    "contactNumber": "+1-555-0101",
                    "email": "john.smith@email.com",
                    "address": "123 Main St, New York, NY",
                    "emergencyContact": {
                        "name": "Jane Smith",
                        "relation": "Spouse",
                        "phone": "+1-555-0102"
                    },
                    "lastVisit": "2025-10-10",
                    "createdAt": datetime.now()
                },
                {
                    "_id": "patient_002",
                    "name": "Emily Johnson",
                    "age": 32,
                    "gender": "Female",
                    "bloodType": "A+",
                    "allergies": [],
                    "chronicConditions": ["Asthma"],
                    "contactNumber": "+1-555-0201",
                    "email": "emily.j@email.com",
                    "address": "456 Oak Ave, Boston, MA",
                    "emergencyContact": {
                        "name": "Michael Johnson",
                        "relation": "Brother",
                        "phone": "+1-555-0202"
                    },
                    "lastVisit": "2025-10-12",
                    "createdAt": datetime.now()
                },
                {
                    "_id": "patient_003",
                    "name": "Robert Williams",
                    "age": 58,
                    "gender": "Male",
                    "bloodType": "B-",
                    "allergies": ["Sulfa drugs"],
                    "chronicConditions": ["Heart Disease", "High Cholesterol"],
                    "contactNumber": "+1-555-0301",
                    "email": "r.williams@email.com",
                    "address": "789 Elm St, Chicago, IL",
                    "emergencyContact": {
                        "name": "Sarah Williams",
                        "relation": "Daughter",
                        "phone": "+1-555-0302"
                    },
                    "lastVisit": "2025-10-08",
                    "createdAt": datetime.now()
                },
                {
                    "_id": "patient_004",
                    "name": "Maria Garcia",
                    "age": 28,
                    "gender": "Female",
                    "bloodType": "AB+",
                    "allergies": ["Latex"],
                    "chronicConditions": [],
                    "contactNumber": "+1-555-0401",
                    "email": "m.garcia@email.com",
                    "address": "321 Pine St, Los Angeles, CA",
                    "emergencyContact": {
                        "name": "Carlos Garcia",
                        "relation": "Father",
                        "phone": "+1-555-0402"
                    },
                    "lastVisit": "2025-10-15",
                    "createdAt": datetime.now()
                }
            ]
            self.patients.insert_many(sample_patients)

        if self.doctors.count_documents({}) == 0:
            sample_doctors = [
                {
                    "_id": "doctor_001",
                    "name": "Dr. Sarah Chen",
                    "specialty": "Cardiology",
                    "experience": 15,
                    "availability": ["Monday", "Wednesday", "Friday"],
                    "contactNumber": "+1-555-1001",
                    "email": "dr.chen@hospital.com"
                },
                {
                    "_id": "doctor_002",
                    "name": "Dr. Michael Brown",
                    "specialty": "Endocrinology",
                    "experience": 12,
                    "availability": ["Tuesday", "Thursday"],
                    "contactNumber": "+1-555-1002",
                    "email": "dr.brown@hospital.com"
                },
                {
                    "_id": "doctor_003",
                    "name": "Dr. Lisa Anderson",
                    "specialty": "Pulmonology",
                    "experience": 8,
                    "availability": ["Monday", "Tuesday", "Wednesday"],
                    "contactNumber": "+1-555-1003",
                    "email": "dr.anderson@hospital.com"
                }
            ]
            self.doctors.insert_many(sample_doctors)

    def get_all_patients(self):
        patients = list(self.patients.find({}))
        for patient in patients:
            if 'createdAt' in patient:
                patient['createdAt'] = patient['createdAt'].isoformat()
        return patients

    def get_patient_by_id(self, patient_id):
        patient = self.patients.find_one({"_id": patient_id})
        if patient and 'createdAt' in patient:
            patient['createdAt'] = patient['createdAt'].isoformat()
        return patient

    def get_all_doctors(self):
        return list(self.doctors.find({}))

    def get_doctor_by_id(self, doctor_id):
        return self.doctors.find_one({"_id": doctor_id})

    def create_appointment(self, appointment_data):
        appointment_data['createdAt'] = datetime.now()
        result = self.appointments.insert_one(appointment_data)
        return str(result.inserted_id)

    def is_connected(self):
        try:
            self.client.admin.command('ping')
            return True
        except:
            return False
