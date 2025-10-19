import { useState, useEffect } from 'react';
import { Activity, Database, Users, TrendingUp, Heart, Network } from 'lucide-react';
import DatabaseOverview from './components/DatabaseOverview';
import PatientRecords from './components/PatientRecords';
import TreatmentRecommendations from './components/TreatmentRecommendations';
import MedicalAnalytics from './components/MedicalAnalytics';
import SystemArchitecture from './components/SystemArchitecture';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [healthStatus, setHealthStatus] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setHealthStatus(data))
      .catch(err => console.error('Health check failed:', err));
  }, []);

  const tabs = [
    { id: 'overview', name: 'Database Overview', icon: Database },
    { id: 'patients', name: 'Patient Records', icon: Users },
    { id: 'recommendations', name: 'Treatment Recommendations', icon: Heart },
    { id: 'analytics', name: 'Medical Analytics', icon: TrendingUp },
    { id: 'architecture', name: 'System Architecture', icon: Network }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                <Activity className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Healthcare Patient Management</h1>
                <p className="text-sm text-slate-600">NoSQL Database Integration Project</p>
              </div>
            </div>
            {healthStatus && (
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg">
                <div className={`w-2.5 h-2.5 rounded-full ${
                  healthStatus.status === 'healthy' ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                }`} />
                <span className="text-sm font-medium text-slate-700">
                  {healthStatus.status === 'healthy' ? 'All Systems Operational' : 'System Error'}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <nav className="flex gap-2 mb-6 bg-white p-2 rounded-xl shadow-sm border border-slate-200">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{tab.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          {activeTab === 'overview' && <DatabaseOverview healthStatus={healthStatus} />}
          {activeTab === 'patients' && <PatientRecords />}
          {activeTab === 'recommendations' && <TreatmentRecommendations />}
          {activeTab === 'analytics' && <MedicalAnalytics />}
          {activeTab === 'architecture' && <SystemArchitecture />}
        </div>
      </div>
    </div>
  );
}

export default App;
