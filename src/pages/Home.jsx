import { useState, useEffect } from 'react';
import { getIncidents, getStats } from '../services/api';
import Dashboard from '../components/Dashboard';
import IncidentCard from '../components/IncidentCard';
import { Search, Filter } from 'lucide-react';

export default function Home() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState({ status: '', severity: '' });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [filter]);

  const loadData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter.status) params.status = filter.status;
      if (filter.severity) params.severity = filter.severity;

      const [incRes, statsRes] = await Promise.all([
        getIncidents(params),
        getStats(),
      ]);
      setIncidents(incRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = incidents.filter((inc) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      inc.title?.toLowerCase().includes(q) ||
      inc.description?.toLowerCase().includes(q) ||
      inc.system?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Incident Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          AI-powered incident resolution — analyze, recommend, fix
        </p>
      </div>

      <Dashboard stats={stats} />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            className="w-full bg-gray-900 border border-gray-800 rounded-md pl-9 pr-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search incidents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="bg-gray-900 border border-gray-800 rounded-md px-3 py-2 text-sm text-gray-300 outline-none"
          value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="Open">Open</option>
          <option value="Analyzed">Analyzed</option>
          <option value="Resolved">Resolved</option>
        </select>
        <select
          className="bg-gray-900 border border-gray-800 rounded-md px-3 py-2 text-sm text-gray-300 outline-none"
          value={filter.severity}
          onChange={(e) => setFilter({ ...filter, severity: e.target.value })}
        >
          <option value="">All Severity</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Incident List */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading incidents...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No incidents found. Create one to get started.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inc) => (
            <IncidentCard key={inc._id} incident={inc} />
          ))}
        </div>
      )}
    </div>
  );
}
