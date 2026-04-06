import { useState } from 'react';
import { uploadLog } from '../services/api';
import { Upload, FileText, Check } from 'lucide-react';

export default function LogUpload({ incidentId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const { data } = await uploadLog(incidentId, file);
      setResult(data);
      setFile(null);
      if (onUploaded) onUploaded(data);
    } catch (err) {
      alert('Failed to upload log');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <label className="flex-1 flex items-center gap-2 bg-gray-800 border border-gray-700 border-dashed rounded-md px-4 py-3 cursor-pointer hover:border-gray-500">
          <Upload className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-400">
            {file ? file.name : 'Choose .log, .txt, or .json file'}
          </span>
          <input
            type="file"
            accept=".log,.txt,.json,.csv"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white text-sm px-4 py-2.5 rounded-md"
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </div>

      {result && (
        <div className="bg-gray-800 rounded-md p-3 border border-gray-700">
          <div className="flex items-center gap-2 text-green-400 text-sm mb-2">
            <Check className="w-4 h-4" />
            <span>Log uploaded: {result.fileName}</span>
          </div>
          {result.parsedErrors?.length > 0 && (
            <div>
              <p className="text-xs text-gray-500 mb-1">Extracted errors ({result.parsedErrors.length}):</p>
              <ul className="space-y-1">
                {result.parsedErrors.slice(0, 5).map((err, i) => (
                  <li key={i} className="text-xs text-red-400 font-mono truncate">
                    <FileText className="w-3 h-3 inline mr-1" />
                    {err}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
