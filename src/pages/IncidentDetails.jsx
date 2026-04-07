import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getIncident, analyzeIncident, submitFeedback } from '../services/api';
import LogUpload from '../components/LogUpload';
import RecommendationPanel from '../components/RecommendationPanel';
import ChatPanel from '../components/ChatPanel';
import {
  Zap, FileText, Clock, Tag, Server, AlertTriangle,
  ThumbsUp, ThumbsDown, Loader2,
} from 'lucide-react';

const severityColors = {
  Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  High: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Low: 'bg-green-500/20 text-green-400 border-green-500/30',
};

export default function IncidentDetails() {
  const { id } = useParams();
  const [incident, setIncident] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('analysis');

  useEffect(() => {
    loadIncident();
  }, [id]);

  const loadIncident = async () => {
    try {
      const { data } = await getIncident(id);
      setIncident(data);

      // If already analyzed, build analysis from existing data
      if (data.predictedRootCause && data.solutions?.length > 0) {
        const latestSolution = data.solutions[data.solutions.length - 1];
        setAnalysis({
          summary: data.summary,
          severity: data.severity,
          rootCause: data.predictedRootCause,
          confidence: data.confidence,
          recommendedSteps: latestSolution?.recommendedSteps || [],
          generatedScript: latestSolution?.generatedScript || '',
          similarIncidents: [],
        });
      }
    } catch (err) {
      console.error('Failed to load incident:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const { data } = await analyzeIncident(id);
      setAnalysis(data);
      // Refresh incident to get updated fields
      const updated = await getIncident(id);
      setIncident(updated.data);
    } catch (err) {
      alert('Analysis failed. Make sure the backend is running.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFeedback = async (accepted) => {
    try {
      await submitFeedback({ incidentId: id, accepted, rating: accepted ? 5 : 1 });
      alert(accepted ? 'Feedback submitted — marked as helpful!' : 'Feedback noted. Thanks!');
      loadIncident();
    } catch {
      alert('Failed to submit feedback');
    }
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;
  if (!incident) return <div className="text-center py-12 text-red-400">Incident not found</div>;

  const created = new Date(incident.createdAt).toLocaleString();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {incident.severity && (
                <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded border ${severityColors[incident.severity] || ''}`}>
                  {incident.severity}
                </span>
              )}
              <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">{incident.status}</span>
            </div>
            <h1 className="text-xl font-bold text-white">{incident.title}</h1>
            <p className="text-sm text-gray-400 mt-2">{incident.description}</p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{created}</span>
              {incident.category && <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" />{incident.category}</span>}
              {incident.system && <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5" />{incident.system}</span>}
              {incident.source && <span>Source: {incident.source}</span>}
            </div>
          </div>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 text-white text-sm px-4 py-2 rounded-md flex-shrink-0"
          >
            {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {analyzing ? 'Analyzing...' : analysis ? 'Re-Analyze' : 'Analyze with AI'}
          </button>
        </div>

        {/* Summary */}
        {(analysis?.summary || incident.summary) && (
          <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-md p-3">
            <p className="text-sm text-blue-300">
              <strong>AI Summary:</strong> {analysis?.summary || incident.summary}
            </p>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-900 rounded-lg p-1 border border-gray-800 w-fit">
        {['analysis', 'logs', 'chat'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize ${
              activeTab === tab ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'analysis' && (
        <div className="space-y-4">
          {analysis ? (
            <>
              <RecommendationPanel analysis={analysis} />
              {/* Feedback */}
              <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
                <p className="text-sm text-gray-400 mb-3">Was this analysis helpful?</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleFeedback(true)}
                    className="flex items-center gap-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 text-sm px-4 py-2 rounded-md border border-green-600/30"
                  >
                    <ThumbsUp className="w-4 h-4" /> Helpful
                  </button>
                  <button
                    onClick={() => handleFeedback(false)}
                    className="flex items-center gap-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm px-4 py-2 rounded-md border border-red-600/30"
                  >
                    <ThumbsDown className="w-4 h-4" /> Not Helpful
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
              <p>Click "Analyze with AI" to start the analysis pipeline</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="space-y-4">
          <LogUpload incidentId={id} onUploaded={loadIncident} />

          {/* Existing Logs */}
          {incident.logs?.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-300">Uploaded Logs</h3>
              {incident.logs.map((log) => (
                <div key={log._id} className="bg-gray-900 rounded-lg p-4 border border-gray-800">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-white">{log.fileName}</span>
                  </div>
                  {log.parsedErrors?.length > 0 && (
                    <div className="mb-2">
                      <p className="text-xs text-gray-500 mb-1">Extracted Errors:</p>
                      <ul className="space-y-1">
                        {log.parsedErrors.map((err, i) => (
                          <li key={i} className="text-xs text-red-400 font-mono">{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <details className="mt-2">
                    <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-300">
                      View raw log
                    </summary>
                    <pre className="mt-2 bg-gray-950 rounded p-2 text-xs text-gray-400 font-mono overflow-x-auto max-h-60">
                      {log.content}
                    </pre>
                  </details>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'chat' && <ChatPanel incidentId={id} />}
    </div>
  );
}
