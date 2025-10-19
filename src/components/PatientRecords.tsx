import { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, AlertCircle, Activity, Calendar } from 'lucide-react';

interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  allergies: string[];
  chronicConditions: string[];
  contactNumber: string;
  email: string;
  address: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  lastVisit: string;
}

function PatientRecords() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [cacheHit, setCacheHit] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/patients')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPatients(data.patients);
          if (data.patients.length > 0) {
            fetchPatientDetails(data.patients[0]._id);
          }
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching patients:', err);
        setLoading(false);
      });
  }, []);

  const fetchPatientDetails = (patientId: string) => {
    fetch(`http://localhost:5000/api/patients/${patientId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setSelectedPatient(data.patient);
          setCacheHit(data.cache_hit);
        }
      })
      .catch(err => console.error('Error fetching patient details:', err));
  };

  if (loading) {
    return <div className="text-center py-12 text-slate-600">Loading patient records...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Patient Records</h2>
          <p className="text-slate-600">MongoDB flexible document storage for patient information</p>
        </div>
        {selectedPatient && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${
            cacheHit ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
          }`}>
            <Activity className="w-3.5 h-3.5" />
            {cacheHit ? 'Redis Cache Hit' : 'MongoDB Direct Query'}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3">
          <p className="text-sm font-semibold text-slate-700">Select Patient</p>
          {patients.map(patient => (
            <button
              key={patient._id}
              onClick={() => fetchPatientDetails(patient._id)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                selectedPatient?._id === patient._id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 truncate">{patient.name}</p>
                  <p className="text-sm text-slate-600">{patient.age} years • {patient.gender}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {selectedPatient && (
          <div className="lg:col-span-2 bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{selectedPatient.name}</h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                  <span>{selectedPatient.age} years old</span>
                  <span>•</span>
                  <span>{selectedPatient.gender}</span>
                  <span>•</span>
                  <span className="font-medium text-red-600">Blood Type: {selectedPatient.bloodType}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs bg-slate-100 px-3 py-1.5 rounded-lg">
                <Calendar className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-slate-700">Last Visit: {selectedPatient.lastVisit}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Contact Information</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-700">{selectedPatient.contactNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-700">{selectedPatient.email}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                      <span className="text-slate-700">{selectedPatient.address}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Emergency Contact</p>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="font-semibold text-slate-900 text-sm">{selectedPatient.emergencyContact.name}</p>
                    <p className="text-xs text-slate-600 mt-1">{selectedPatient.emergencyContact.relation}</p>
                    <p className="text-sm text-slate-700 mt-2">{selectedPatient.emergencyContact.phone}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Allergies</p>
                  {selectedPatient.allergies.length > 0 ? (
                    <div className="space-y-2">
                      {selectedPatient.allergies.map((allergy, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                          <AlertCircle className="w-4 h-4 text-red-600" />
                          <span className="text-sm font-medium text-red-900">{allergy}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic">No known allergies</p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Chronic Conditions</p>
                  {selectedPatient.chronicConditions.length > 0 ? (
                    <div className="space-y-2">
                      {selectedPatient.chronicConditions.map((condition, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                          <Activity className="w-4 h-4 text-blue-600" />
                          <span className="text-sm text-blue-900">{condition}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic">No chronic conditions</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-slate-100 rounded-lg p-4 border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 mb-2">💡 MongoDB Advantage</p>
              <p className="text-sm text-slate-700">
                This flexible schema allows each patient to have different fields. Some have allergies, some don't.
                Traditional SQL databases would require multiple tables and complex joins to represent this data.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientRecords;
