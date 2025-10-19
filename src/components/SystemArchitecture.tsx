import { Code, Database, Zap, Server, GitBranch } from 'lucide-react';

function SystemArchitecture() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">System Architecture</h2>
        <p className="text-slate-600">Complete technical overview of the healthcare management system</p>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl p-6 font-mono text-sm">
        <pre className="overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────┐
│                  Frontend (React + TypeScript)               │
│              Modern UI with Tailwind CSS Styling             │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP REST API
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Backend (Python + Flask)                    │
│              API Gateway & Database Orchestration            │
└─┬────────────┬────────────┬────────────┬──────────────────┘
  │            │            │            │
  ▼            ▼            ▼            ▼
┌─────────┐ ┌───────┐ ┌────────────┐ ┌──────────┐
│MongoDB  │ │Redis  │ │Cassandra   │ │Neo4j     │
│Port     │ │Port   │ │Port        │ │Port      │
│27017    │ │6379   │ │9042        │ │7687      │
└─────────┘ └───────┘ └────────────┘ └──────────┘`}
        </pre>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
              <Server className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Backend Stack</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Flask:</strong> Lightweight Python web framework</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>pymongo:</strong> MongoDB Python driver</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>redis-py:</strong> Redis client for Python</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>cassandra-driver:</strong> DataStax Cassandra driver</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>neo4j:</strong> Official Neo4j Python driver</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>flask-cors:</strong> Cross-origin resource sharing</span>
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-2 rounded-lg">
              <Code className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Frontend Stack</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span><strong>React 18:</strong> Modern UI library with hooks</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span><strong>TypeScript:</strong> Type-safe JavaScript</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span><strong>Vite:</strong> Fast build tool and dev server</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span><strong>Tailwind CSS:</strong> Utility-first CSS framework</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 font-bold">•</span>
              <span><strong>Lucide React:</strong> Beautiful icon library</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-lg">
            <GitBranch className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Data Flow Example</h3>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="font-semibold text-slate-900 mb-2 text-sm">1. User Views Patient Record</p>
            <ul className="space-y-1 text-sm text-slate-700 ml-4">
              <li>→ Frontend requests patient data from Flask API</li>
              <li>→ Flask checks Redis cache for patient record</li>
              <li>→ If cache miss, query MongoDB for patient document</li>
              <li>→ Cache result in Redis with 5-minute TTL</li>
              <li>→ Return data to frontend for display</li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="font-semibold text-slate-900 mb-2 text-sm">2. Medical Event Recorded</p>
            <ul className="space-y-1 text-sm text-slate-700 ml-4">
              <li>→ Doctor submits medical event through frontend</li>
              <li>→ Flask API receives event data</li>
              <li>→ Insert event into Cassandra time-series table</li>
              <li>→ Update patient graph in Neo4j (diagnosis/treatment relationships)</li>
              <li>→ Invalidate patient cache in Redis if needed</li>
              <li>→ Return success confirmation</li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="font-semibold text-slate-900 mb-2 text-sm">3. Treatment Recommendation Generated</p>
            <ul className="space-y-1 text-sm text-slate-700 ml-4">
              <li>→ Frontend requests recommendations for patient</li>
              <li>→ Flask queries Neo4j graph database</li>
              <li>→ Neo4j traverses patient→disease→treatment relationships</li>
              <li>→ Filters out treatments patient already receives</li>
              <li>→ Enriches results with patient data from MongoDB</li>
              <li>→ Returns ranked recommendations with confidence scores</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-2 rounded-lg">
            <Database className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Database Integration Code</h3>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">MongoDB Handler</p>
            <div className="bg-slate-900 text-green-400 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <pre>{`class MongoDBHandler:
    def __init__(self):
        self.client = MongoClient(Config.MONGODB_URI)
        self.db = self.client[Config.MONGODB_DB]
        self.patients = self.db['patients']

    def get_patient_by_id(self, patient_id):
        return self.patients.find_one({"_id": patient_id})`}</pre>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Redis Handler</p>
            <div className="bg-slate-900 text-green-400 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <pre>{`class RedisHandler:
    def cache_patient(self, patient_id, data, ttl=300):
        key = f"patient:{patient_id}"
        self.client.setex(key, ttl, json.dumps(data))

    def get_cached_patient(self, patient_id):
        cached = self.client.get(f"patient:{patient_id}")
        return json.loads(cached) if cached else None`}</pre>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Cassandra Handler</p>
            <div className="bg-slate-900 text-green-400 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <pre>{`class CassandraHandler:
    def record_medical_event(self, event_data):
        query = """
            INSERT INTO medical_events
            (event_id, patient_id, diagnosis, treatment,
             event_date, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
        """
        self.session.execute(query, tuple(event_data.values()))`}</pre>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Neo4j Handler (Cypher Query)</p>
            <div className="bg-slate-900 text-green-400 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <pre>{`def get_treatment_recommendations(self, patient_id):
    query = """
        MATCH (p:Patient {id: $patient_id})-[:DIAGNOSED_WITH]->(d:Disease)
        MATCH (d)-[:TREATED_WITH]->(t:Treatment)
        WHERE NOT (p)-[:RECEIVING_TREATMENT]->(t)
        RETURN t.name, t.type, d.name, COUNT(d) as relevance
        ORDER BY relevance DESC LIMIT 5
    """
    return session.run(query, patient_id=patient_id)`}</pre>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-3">
          <Zap className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-blue-900">Key Technical Achievements</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p className="text-blue-900 font-semibold">✓ Polyglot Persistence Architecture</p>
            <p className="text-blue-900 font-semibold">✓ RESTful API Design</p>
            <p className="text-blue-900 font-semibold">✓ Intelligent Caching Strategy</p>
            <p className="text-blue-900 font-semibold">✓ Real-time Health Monitoring</p>
          </div>
          <div className="space-y-2">
            <p className="text-blue-900 font-semibold">✓ Graph-based Recommendations</p>
            <p className="text-blue-900 font-semibold">✓ Time-series Analytics</p>
            <p className="text-blue-900 font-semibold">✓ Type-safe Frontend</p>
            <p className="text-blue-900 font-semibold">✓ Responsive Design</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SystemArchitecture;
