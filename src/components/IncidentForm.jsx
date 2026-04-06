import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIncident } from '../services/api';
import { Send } from 'lucide-react';

export default function IncidentForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'General',
    system: '',
    source: 'Manual',
  });
  const [loading, setLoading] = useState(false);

  const categories = ['General', 'Application', 'Infrastructure', 'Database', 'Security', 'Network', 'Performance'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await createIncident(form);
      navigate(`/incidents/${data._id}`);
    } catch (err) {
      alert('Failed to create incident');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div>
        <label className="block text-sm text-gray-400 mb-1">Incident Title *</label>
        <input
          required
          className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          placeholder="e.g. Payment service timeout"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-1">Description *</label>
        <textarea
          required
          rows={5}
          className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-y"
          placeholder="Describe the incident in detail. Paste ticket text here..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Category</label>
          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white outline-none"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">System Name</label>
          <input
            className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            placeholder="e.g. payment-service"
            value={form.system}
            onChange={(e) => setForm({ ...form, system: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-md"
      >
        <Send className="w-4 h-4" />
        {loading ? 'Creating...' : 'Create Incident'}
      </button>
    </form>
  );
}
