import { useState, useEffect } from 'react';
import { Loader2, AlertTriangle, ExternalLink } from 'lucide-react';

export default function DashboardViewer({ dashboard }) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Reset state when dashboard changes
    setIsLoading(true);
    setHasError(false);
    
    // Fallback: remove loader after 5 seconds if iframe onload doesn't fire
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [dashboard?.url]);

  if (!dashboard) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-slate-50 dark:bg-slate-900/50 text-slate-500">
        <div className="h-16 w-16 mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          <Loader2 className="h-8 w-8 text-slate-400" />
        </div>
        <p className="text-lg font-medium">Please select a dashboard</p>
      </div>
    );
  }

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className="flex-1 relative bg-white dark:bg-slate-900 flex flex-col w-full h-full">
      {/* Header bar for dashboard */}
      <div className="h-12 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 flex-shrink-0">
        <h2 className="font-semibold text-slate-800 dark:text-slate-200 truncate">
          {dashboard.name}
        </h2>
        <a 
          href={dashboard.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm border border-blue-500 hover:shadow transform active:scale-95 transition-all flex items-center space-x-1.5 text-sm font-semibold"
          title="Open dashboard in new tab"
        >
          <span>Open Raw</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="flex-1 relative w-full h-full bg-slate-100 dark:bg-slate-950">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
            <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Loading {dashboard.name}...
            </p>
          </div>
        )}

        {hasError ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 p-6 text-center">
            <div className="h-16 w-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Failed to load dashboard
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mb-6">
              The dashboard at <span className="font-mono text-xs bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded">{dashboard.url}</span> couldn't be loaded in this frame. It might be restricting cross-origin framing.
            </p>
            <a 
              href={dashboard.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center shadow-sm"
            >
              Open in New Tab <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </div>
        ) : (
          <iframe
            src={dashboard.url}
            title={dashboard.name}
            className="w-full h-full border-0 absolute inset-0"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            allow="fullscreen"
          />
        )}
      </div>
    </div>
  );
}
