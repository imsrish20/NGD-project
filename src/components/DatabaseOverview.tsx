import { Database, Zap, BarChart3, Network, CheckCircle2, XCircle } from 'lucide-react';

interface Props {
  healthStatus: any;
}

function DatabaseOverview({ healthStatus }: Props) {
  const databases = [
    {
      name: 'MongoDB',
      icon: Database,
      color: 'from-green-500 to-green-600',
      role: 'Patient Records Storage',
      description: 'Stores flexible patient documents with varying medical histories, doctor information, and appointment details',
      features: [
        'Flexible schema for diverse patient data',
        'Rich querying capabilities',
        'Ideal for read-heavy operations',
        'Native JSON support'
      ],
      connected: healthStatus?.databases?.mongodb?.connected
    },
    {
      name: 'Redis',
      icon: Zap,
      color: 'from-red-500 to-red-600',
      role: 'Caching & Session Management',
      description: 'Provides sub-millisecond response times for frequently accessed patient data and manages active user sessions',
      features: [
        'In-memory storage for ultra-fast access',
        'TTL-based automatic expiration',
        'Real-time counters and metrics',
        'Session state management'
      ],
      connected: healthStatus?.databases?.redis?.connected
    },
    {
      name: 'Cassandra',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
      role: 'Medical Analytics & Time-Series Data',
      description: 'Handles massive amounts of medical events, vital signs, and historical patient data for analytics',
      features: [
        'Optimized for time-series data',
        'High write throughput',
        'Linear scalability',
        'No single point of failure'
      ],
      connected: healthStatus?.databases?.cassandra?.connected
    },
    {
      name: 'Neo4j',
      icon: Network,
      color: 'from-purple-500 to-purple-600',
      role: 'Treatment Recommendations',
      description: 'Maps relationships between patients, diseases, and treatments to provide intelligent medical recommendations',
      features: [
        'Graph model for complex relationships',
        'Fast pattern matching',
        'Intuitive Cypher query language',
        'Perfect for recommendation engines'
      ],
      connected: healthStatus?.databases?.neo4j?.connected
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Database Architecture</h2>
        <p className="text-slate-600">
          This healthcare system uses a polyglot persistence architecture, leveraging four specialized NoSQL databases
          to handle different aspects of patient management efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {databases.map((db) => {
          const Icon = db.icon;
          return (
            <div
              key={db.name}
              className="border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-slate-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`bg-gradient-to-br ${db.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{db.name}</h3>
                    <p className="text-sm text-slate-600">{db.role}</p>
                  </div>
                </div>
                {db.connected !== undefined && (
                  db.connected ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )
                )}
              </div>

              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                {db.description}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Key Features</p>
                <ul className="space-y-2">
                  {db.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-3">Why Polyglot Persistence?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="font-semibold text-slate-900 mb-1">Performance</p>
            <p className="text-slate-700">Each database is optimized for specific operations, improving overall system speed by 10-100x</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-1">Scalability</p>
            <p className="text-slate-700">Databases scale independently based on their specific workload requirements</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-1">Resilience</p>
            <p className="text-slate-700">Failure in one system doesn't affect others, ensuring high availability</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DatabaseOverview;
