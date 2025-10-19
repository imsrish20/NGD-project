import { useState, useEffect } from 'react';
import { BarChart3, Activity, Calendar, TrendingUp } from 'lucide-react';

interface MedicalEvent {
  event_id: string;
  patient_id: string;
  patient_name: string;
  event_type: string;
  diagnosis: string;
  treatment: string;
  doctor_name: string;
  event_date: string;
  created_at: string;
}

interface Summary {
  total_events: number;
  event_types: { [key: string]: number };
}

function MedicalAnalytics() {
  const [events, setEvents] = useState<MedicalEvent[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/analytics/events?limit=50')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEvents(data.events);
          setSummary(data.summary);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching analytics:', err);
        setLoading(false);
      });
  }, []);

  const getEventTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'Checkup': 'bg-green-100 text-green-700 border-green-200',
      'Emergency': 'bg-red-100 text-red-700 border-red-200',
      'Follow-up': 'bg-blue-100 text-blue-700 border-blue-200',
      'Lab Test': 'bg-purple-100 text-purple-700 border-purple-200'
    };
    return colors[type] || 'bg-slate-100 text-slate-700 border-slate-200';
  };

  if (loading) {
    return <div className="text-center py-12 text-slate-600">Loading analytics data...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Medical Analytics</h2>
        <p className="text-slate-600">Cassandra time-series database for tracking medical events and patient history</p>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-900 text-sm">Time-Series Optimization</p>
            <p className="text-sm text-blue-800 mt-1">
              Cassandra excels at handling massive amounts of time-ordered data with high write throughput.
              Perfect for medical event logging, vital signs tracking, and historical analytics.
            </p>
          </div>
        </div>
      </div>

      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-semibold text-slate-600">Total Events</p>
            </div>
            <p className="text-3xl font-bold text-slate-900">{summary.total_events}</p>
          </div>

          {Object.entries(summary.event_types).map(([type, count]) => (
            <div key={type} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${getEventTypeColor(type).replace('text-', 'bg-').replace('-700', '-500')}`}>
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm font-semibold text-slate-600">{type}</p>
              </div>
              <p className="text-3xl font-bold text-slate-900">{count}</p>
            </div>
          ))}
        </div>
      )}

      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-slate-700" />
          <h3 className="text-lg font-bold text-slate-900">Recent Medical Events</h3>
        </div>

        <div className="space-y-3">
          {events.slice(0, 10).map((event) => (
            <div
              key={event.event_id}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-bold text-slate-900">{event.patient_name}</h4>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getEventTypeColor(event.event_type)}`}>
                      {event.event_type}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">Patient ID: {event.patient_id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-700">{event.event_date}</p>
                  <p className="text-xs text-slate-500 mt-1">{new Date(event.created_at).toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Diagnosis</p>
                  <p className="text-sm text-slate-800 font-medium">{event.diagnosis}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Treatment</p>
                  <p className="text-sm text-slate-800">{event.treatment}</p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-600">
                  <span className="font-semibold">Doctor:</span> {event.doctor_name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-100 rounded-xl p-5 border border-slate-200">
        <p className="text-xs font-semibold text-slate-600 mb-2">📊 Cassandra Advantages</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
          <div>
            <p className="font-semibold text-slate-900 mb-1">Write Performance</p>
            <p>Optimized for high-speed writes, handling thousands of events per second without degradation</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-1">Time-Series Queries</p>
            <p>Efficient date-based partitioning makes historical analysis extremely fast</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-1">Scalability</p>
            <p>Linearly scalable - add more nodes to handle more data without redesigning the schema</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MedicalAnalytics;
