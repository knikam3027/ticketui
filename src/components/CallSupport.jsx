import { useState, useEffect, useRef, useCallback } from 'react';
import { Phone, PhoneOff, PhoneCall } from 'lucide-react';

const SUPPORT_LINK = atob('aHR0cHM6Ly9tZWV0Lmdvb2dsZS5jb20vZHJpLXZpcmQta3Bi');

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function CallSupport() {
  const [status, setStatus] = useState('idle'); // idle | connecting | active
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);
  const windowRef = useRef(null);

  const startCall = useCallback(() => {
    setStatus('connecting');
    setSeconds(0);
    windowRef.current = window.open(SUPPORT_LINK, '_blank', 'noopener,noreferrer');

    // Simulate connection delay
    setTimeout(() => {
      setStatus('active');
    }, 2000);
  }, []);

  const endCall = useCallback(() => {
    setStatus('idle');
    setSeconds(0);
    if (timerRef.current) clearInterval(timerRef.current);
    if (windowRef.current && !windowRef.current.closed) {
      windowRef.current.close();
    }
    windowRef.current = null;
  }, []);

  useEffect(() => {
    if (status === 'active') {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [status]);

  // Idle state — floating call button
  if (status === 'idle') {
    return (
      <button
        onClick={startCall}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white pl-4 pr-5 py-3 rounded-full shadow-lg shadow-green-900/40 transition-all duration-200 cursor-pointer group"
        title="Call Support"
      >
        <Phone className="w-5 h-5 group-hover:animate-pulse" />
        <span className="text-sm font-medium">Call Support</span>
      </button>
    );
  }

  // Connecting / Active state — call widget
  return (
    <div className="fixed bottom-6 right-6 z-50 w-64 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
      {/* Header */}
      <div className={`px-4 py-3 flex items-center gap-3 ${status === 'connecting' ? 'bg-yellow-600/20' : 'bg-green-600/20'}`}>
        <div className="relative">
          <PhoneCall className={`w-5 h-5 ${status === 'connecting' ? 'text-yellow-400 animate-pulse' : 'text-green-400'}`} />
          {status === 'active' && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full animate-ping" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">Live Support</p>
          <p className={`text-xs ${status === 'connecting' ? 'text-yellow-300' : 'text-green-300'}`}>
            {status === 'connecting' ? 'Connecting...' : 'Connected'}
          </p>
        </div>
      </div>

      {/* Timer + Disconnect */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {status === 'active' && (
            <>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-lg font-mono text-white">{formatTime(seconds)}</span>
            </>
          )}
          {status === 'connecting' && (
            <span className="text-sm text-gray-400">Starting call...</span>
          )}
        </div>
        <button
          onClick={endCall}
          className="flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-medium px-3 py-2 rounded-full transition-colors cursor-pointer"
        >
          <PhoneOff className="w-3.5 h-3.5" />
          End
        </button>
      </div>
    </div>
  );
}
