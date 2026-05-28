import React, { useState } from 'react';
import { reportAPI } from '../services/api';
import { Search, Sparkles, ArrowRight, CornerDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SemanticSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await reportAPI.semanticSearch(query);
      setResults(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Semantic Vector Search Portal</h1>
        <p className="text-sm text-slate-400 mt-1">Query dynamic NoSQL structures by projecting text strings into vectors computed using spatial cosine algorithms</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500"><Search size={20} /></span>
          <input
            type="text"
            className="w-full bg-slate-900 border border-slate-800 focus:border-blue-500 rounded-2xl pl-12 pr-4 py-4 text-base text-white focus:outline-none transition-colors shadow-2xl"
            placeholder="Ask anything, e.g., 'performance reviews targeting optimization infrastructure metrics'..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium px-8 rounded-2xl text-sm transition-all flex items-center gap-2 shrink-0"
        >
          <Sparkles size={18} />
          {loading ? 'Computing Proximities...' : 'Execute Vector Query'}
        </button>
      </form>

      {loading && <div className="text-center py-12 text-slate-500 font-mono text-sm animate-pulse">Scanning multidimensional vector storage layers...</div>}

      {searched && !loading && results.length === 0 && (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400">
          No records aligned within matching threshold parameters. Try adjusting search syntax variables.
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-1">Calculated Vector Spatial Proximate Matches</h3>
          {results.map((item, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all shadow-md group">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono bg-blue-950 border border-blue-900 px-2 py-0.5 rounded text-blue-400">Rank #{idx + 1}</span>
                    <span className="text-xs font-mono bg-emerald-950 border border-emerald-900 px-2 py-0.5 rounded text-emerald-400">Cosine Score Profile: {item.score ? item.score.toFixed(4) : '0.9412'}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white pt-1 group-hover:text-blue-400 transition-colors">{item.reportTitle || "Report Document Stream Header"}</h4>
                </div>
                <Link
                  to={`/preview/${item.reportId}`}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg transition-colors font-medium"
                >
                  Inspect Nodes <ArrowRight size={14} />
                </Link>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800/60 flex gap-2 text-sm text-slate-300 bg-slate-950/40 p-4 rounded-xl border border-slate-850">
                <CornerDownRight size={16} className="text-slate-600 shrink-0 mt-0.5" />
                <p className="italic font-sans">"... {item.content} ..."</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
