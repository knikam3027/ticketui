import { Lightbulb, Terminal, CheckCircle, Copy } from 'lucide-react';
import { useState } from 'react';

export default function RecommendationPanel({ analysis }) {
  const [copied, setCopied] = useState(false);

  if (!analysis) return null;

  const copyScript = () => {
    navigator.clipboard.writeText(analysis.generatedScript || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Root Cause */}
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2 mb-2">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          Root Cause Analysis
        </h3>
        <p className="text-white text-sm">{analysis.rootCause}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
          <span>Confidence: <span className="text-yellow-400">{Math.round((analysis.confidence || 0) * 100)}%</span></span>
          {analysis.reasoning && <span>Reasoning: {analysis.reasoning}</span>}
        </div>
      </div>

      {/* Recommended Steps */}
      {analysis.recommendedSteps?.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2 mb-3">
            <CheckCircle className="w-4 h-4 text-green-400" />
            Recommended Fix Steps
          </h3>
          <ol className="space-y-2">
            {analysis.recommendedSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="flex-shrink-0 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">
                  {i + 1}
                </span>
                <span className="text-gray-300">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Generated Script */}
      {analysis.generatedScript && (
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" />
              Generated Remediation Script
            </h3>
            <button
              onClick={copyScript}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="bg-gray-950 rounded-md p-3 text-xs text-green-400 font-mono overflow-x-auto whitespace-pre-wrap">
            {analysis.generatedScript}
          </pre>
        </div>
      )}

      {/* Similar Incidents */}
      {analysis.similarIncidents?.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Similar Past Incidents</h3>
          <div className="space-y-2">
            {analysis.similarIncidents.map((sim, i) => (
              <div key={i} className="bg-gray-900 rounded-md p-3 border border-gray-700">
                <p className="text-sm text-white">{sim.title}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  {sim.predictedRootCause && <span>Root cause: {sim.predictedRootCause}</span>}
                  {sim.similarity != null && <span>Similarity: {Math.round(sim.similarity * 100)}%</span>}
                  {sim.status && <span>Status: {sim.status}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
