import IncidentForm from '../components/IncidentForm';

export default function NewIncident() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Create New Incident</h1>
        <p className="text-sm text-gray-500 mt-1">
          Submit a new incident ticket for AI-powered analysis
        </p>
      </div>
      <IncidentForm />
    </div>
  );
}
