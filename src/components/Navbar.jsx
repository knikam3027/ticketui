import { Link } from 'react-router-dom';
import { ShieldAlert, Plus } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg">
          <ShieldAlert className="w-6 h-6 text-blue-400" />
          <span>AI Incident Copilot</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-300 hover:text-white text-sm">
            Dashboard
          </Link>
          <Link
            to="/new"
            className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-sm px-3 py-1.5 rounded-md"
          >
            <Plus className="w-4 h-4" />
            New Incident
          </Link>
        </div>
      </div>
    </nav>
  );
}
