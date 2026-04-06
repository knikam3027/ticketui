import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#6366f1'];

export default function Dashboard({ stats }) {
  if (!stats) return null;

  const severityData = Object.entries(stats.severityDistribution || {}).map(
    ([name, value]) => ({ name, value })
  );

  const rootCauseData = (stats.topRootCauses || []).map((rc) => ({
    name: rc.cause?.length > 30 ? rc.cause.slice(0, 30) + '…' : rc.cause,
    count: rc.count,
  }));

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Incidents" value={stats.totalIncidents} color="text-blue-400" />
        <StatCard label="Open" value={stats.openIncidents} color="text-yellow-400" />
        <StatCard label="High / Critical" value={stats.highSeverity} color="text-red-400" />
        <StatCard label="AI Success Rate" value={`${stats.aiSuccessRate}%`} color="text-green-400" />
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {severityData.length > 0 && (
          <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
            <h3 className="text-sm font-medium text-gray-400 mb-3">Severity Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={severityData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {severityData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
        {rootCauseData.length > 0 && (
          <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
            <h3 className="text-sm font-medium text-gray-400 mb-3">Top Root Causes</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={rootCauseData} layout="vertical" margin={{ left: 10 }}>
                <XAxis type="number" stroke="#6b7280" />
                <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
      <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value ?? '—'}</p>
    </div>
  );
}
