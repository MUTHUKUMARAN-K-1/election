import React, { useEffect, useState } from 'react';
import { Activity, TrendingUp, AlertCircle, RefreshCw, Globe } from 'lucide-react';
import { getLiveElectionResults } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import Tooltip from './Tooltip';

interface LiveResult {
  title: string;
  leader: string;
  margin: string;
  status: string;
}

export default function LiveResults() {
  const [results, setResults] = useState<LiveResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchResults = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await getLiveElectionResults("Latest valid US national or state election results");
      if (data && data.length > 0) {
        setResults(data);
      } else {
        // Fallback if the parser fails or no significant events are happening
        setResults([
          { title: "National Polling Update", leader: "Awaiting Data", margin: "N/A", status: "Data gathering" },
          { title: "Key State Races", leader: "Various", margin: "Tight margins", status: "Monitoring" }
        ]);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return (
    <section className="mb-20 bg-slate-900 border-b-4 border-brand-blue rounded-xl p-8 relative overflow-hidden shadow-sm">
      {/* Decorative background logo */}
      <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
        <Activity size={300} />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-700 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded border border-slate-700 bg-slate-800 flex items-center justify-center text-brand-blue">
              <Activity size={20} />
            </div>
            <div>
              <h2 className="text-white text-lg font-bold tracking-tight">Live Election Desk</h2>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mt-1">Real-Time Tracker</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Tooltip content="Powered by Google Search Grounding to fetch the latest aggregate results from the web.">
              <span className="flex items-center gap-2 px-3 py-1.5 bg-blue-900/40 border border-brand-blue/30 text-brand-blue text-[10px] font-bold uppercase tracking-widest rounded">
                <Globe size={12} className="animate-pulse" />
                Google Live Data
              </span>
            </Tooltip>
            <button 
              onClick={fetchResults}
              disabled={loading}
              className="text-slate-400 hover:text-white transition-colors disabled:opacity-50"
              aria-label="Refresh results"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        <div className="min-h-[140px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse bg-slate-800/50 border border-slate-700 h-[120px] rounded p-5 flex flex-col justify-between">
                    <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                    <div className="space-y-2">
                      <div className="h-6 bg-slate-600 rounded w-3/4"></div>
                      <div className="h-3 bg-slate-700 rounded w-1/3"></div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : error ? (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-8 text-slate-400"
              >
                <AlertCircle size={32} className="mb-2 text-red-400" />
                <p className="text-sm font-semibold uppercase tracking-widest">Connection Error</p>
                <p className="text-xs mt-1">Unable to fetch live Google Search data.</p>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {results.map((res, index) => (
                  <div key={index} className="bg-slate-800 border border-slate-700 p-5 rounded relative group hover:border-slate-500 transition-colors flex flex-col">
                    <Tooltip content="Live race data sourced dynamically based on current events.">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 truncate w-full pr-4 pb-0 border-b-0 inline-block">
                        {res.title}
                      </h3>
                    </Tooltip>
                    
                    <div className="mt-auto">
                      <div className="flex items-end justify-between gap-4 mb-2">
                        <p className="text-white text-lg font-bold leading-tight flex-1">
                          {res.leader}
                        </p>
                        <span className="text-emerald-400 text-sm font-bold bg-emerald-400/10 px-2 py-0.5 rounded flex-shrink-0 flex items-center gap-1">
                          <TrendingUp size={12} />
                          {res.margin}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-700/50">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                          {res.status}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
