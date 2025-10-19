import { useState, useEffect } from 'react';
import { Heart, TrendingUp, Users, Network } from 'lucide-react';

interface Recommendation {
  treatment: string;
  type: string;
  disease: string;
  confidence: number;
}

interface SimilarPatient {
  patient_id: string;
  patient_name: string;
  age: number;
  common_diseases: number;
  all_diseases: string[];
}

function TreatmentRecommendations() {
  const [selectedPatient, setSelectedPatient] = useState('patient_001');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [similarPatients, setSimilarPatients] = useState<SimilarPatient[]>([]);
  const [patientName, setPatientName] = useState('');
  const [loading, setLoading] = useState(true);

  const patients = [
    { id: 'patient_001', name: 'John Smith' },
    { id: 'patient_002', name: 'Emily Johnson' },
    { id: 'patient_003', name: 'Robert Williams' },
    { id: 'patient_004', name: 'Maria Garcia' }
  ];

  useEffect(() => {
    fetchRecommendations(selectedPatient);
    fetchSimilarPatients(selectedPatient);
  }, [selectedPatient]);

  const fetchRecommendations = (patientId: string) => {
    setLoading(true);
    fetch(`http://localhost:5000/api/recommendations/${patientId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setRecommendations(data.recommendations);
          setPatientName(data.patient_name);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching recommendations:', err);
        setLoading(false);
      });
  };

  const fetchSimilarPatients = (patientId: string) => {
    fetch(`http://localhost:5000/api/recommendations/similar/${patientId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setSimilarPatients(data.similar_patients);
        }
      })
      .catch(err => console.error('Error fetching similar patients:', err));
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-700 bg-green-100';
    if (confidence >= 60) return 'text-blue-700 bg-blue-100';
    return 'text-amber-700 bg-amber-100';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Treatment Recommendations</h2>
        <p className="text-slate-600">Neo4j graph database analyzes relationships between patients, diseases, and treatments</p>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Network className="w-5 h-5 text-purple-600 mt-0.5" />
          <div>
            <p className="font-semibold text-purple-900 text-sm">Graph Database Power</p>
            <p className="text-sm text-purple-800 mt-1">
              Neo4j traverses the graph of patients → diseases → treatments to find optimal recommendations
              based on proven treatment patterns and similar patient outcomes.
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-700 mb-3">Select Patient</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {patients.map(patient => (
            <button
              key={patient.id}
              onClick={() => setSelectedPatient(patient.id)}
              className={`p-4 rounded-lg border transition-all text-left ${
                selectedPatient === patient.id
                  ? 'border-purple-500 bg-purple-50 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-4 h-4 text-purple-600" />
                <span className="font-semibold text-slate-900 text-sm">{patient.name}</span>
              </div>
              <span className="text-xs text-slate-600">{patient.id}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-600">Analyzing treatment options...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-slate-700" />
              <h3 className="text-lg font-bold text-slate-900">Recommended Treatments for {patientName}</h3>
            </div>

            {recommendations.length > 0 ? (
              <div className="space-y-3">
                {recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{rec.treatment}</h4>
                        <p className="text-sm text-slate-600 mt-1">For: {rec.disease}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getConfidenceColor(rec.confidence)}`}>
                        {rec.confidence}% Match
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-purple-500" />
                        <span className="text-slate-700">Type: <span className="font-medium">{rec.type}</span></span>
                      </div>
                    </div>

                    <div className="mt-4 bg-slate-50 rounded-lg p-3 border border-slate-200">
                      <p className="text-xs text-slate-600">
                        💡 This recommendation is based on proven treatment patterns from the knowledge graph
                        of diseases and their successful treatments.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
                <p className="text-slate-600">No additional treatment recommendations at this time.</p>
                <p className="text-sm text-slate-500 mt-2">Patient is currently receiving all recommended treatments.</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-slate-700" />
              <h3 className="text-lg font-bold text-slate-900">Similar Patients</h3>
            </div>

            {similarPatients.length > 0 ? (
              <div className="space-y-3">
                {similarPatients.map((patient, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-slate-900">{patient.patient_name}</p>
                        <p className="text-xs text-slate-600">{patient.age} years old</p>
                      </div>
                      <div className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-semibold">
                        {patient.common_diseases} shared
                      </div>
                    </div>

                    <div className="mt-3">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Conditions</p>
                      <div className="flex flex-wrap gap-1.5">
                        {patient.all_diseases.slice(0, 3).map((disease, didx) => (
                          <span
                            key={didx}
                            className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                          >
                            {disease}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-center">
                <p className="text-sm text-slate-600">No similar patients found</p>
              </div>
            )}

            <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-purple-900 mb-2">🔗 Graph Relationships</p>
              <p className="text-xs text-purple-800 leading-relaxed">
                Neo4j finds similar patients by traversing disease relationships. This helps identify
                successful treatment patterns from comparable cases.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TreatmentRecommendations;
