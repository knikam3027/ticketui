import { Link } from 'react-router-dom';
import { AlertTriangle, Clock, ChevronRight } from 'lucide-react';

const severityColors = {
  Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  High: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Low: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const statusColors = {
  Open: 'bg-blue-500/20 text-blue-400',
  Analyzed: 'bg-purple-500/20 text-purple-400',
  Resolved: 'bg-green-500/20 text-green-400',
};

export default function IncidentCard({ incident }) {
  const created = new Date(incident.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  return (
    <Link
      to={`/incidents/${incident._id}`}
      className="block bg-gray-900 rounded-lg border border-gray-800 hover:border-gray-600 transition-colors p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {incident.severity && (
              <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded border ${severityColors[incident.severity] || ''}`}>
                {incident.severity}
              </span>
            )}
            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${statusColors[incident.status] || 'bg-gray-700 text-gray-400'}`}>
              {incident.status}
            </span>
            {incident.category && (
              <span className="text-[10px] text-gray-500">{incident.category}</span>
            )}
          </div>
          <h3 className="text-sm font-medium text-white truncate">{incident.title}</h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {incident.summary || incident.description}
          </p>
          <div className="flex items-center gap-3 mt-2 text-[11px] text-gray-600">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {created}
            </span>
            {incident.system && <span>System: {incident.system}</span>}
            {incident.confidence != null && (
              <span className="flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Confidence: {Math.round(incident.confidence * 100)}%
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-600 flex-shrink-0 mt-2" />
      </div>
    </Link>
  );
}
