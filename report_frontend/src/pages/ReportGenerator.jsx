import React, { useEffect, useState } from 'react';
import { reportAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Save, Sparkles, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ReportGenerator() {
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [title, setTitle] = useState('');
  const [sectionTitle, setSectionTitle] = useState('');
  const [sectionContent, setSectionContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    reportAPI.getTemplates()
      .then(res => {
        setTemplates(res.data);
        if (res.data.length > 0) setSelectedTemplate(res.data[0].id);
      })
      .catch(() => setMessage('Error fetching structural schemas from PostgreSQL core node.'));
  }, []);

  const handleAssemble = async (e) => {
    e.preventDefault();
    if (!title || !sectionTitle || !sectionContent) {
      setMessage('All matrix inputs must be filled before execution execution.');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const payload = {
        title,
        templateId: parseInt(selectedTemplate),
        sectionTitle,
        content: sectionContent,
        createdBy: user
      };
      const response = await reportAPI.createReport(payload);
      setMessage('Report committed successfully to hybrid database topologies!');
      setTimeout(() => navigate(`/preview/${response.data.reportId}`), 1500);
    } catch (err) {
      setMessage('Transaction rejected by microservice infrastructure layer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Interactive Report Factory</h1>
        <p className="text-sm text-slate-400 mt-1">Dynamically map relational schemas into SQL and stream textual document structures directly into MongoDB payloads</p>
      </div>

      {message && (
        <div className="p-4 bg-blue-950/40 border border-blue-900 rounded-xl text-sm text-blue-400 flex items-center gap-2">
          <AlertTriangle size={16} />
          <span>{message}</span>
        </div>
      )}

      <form onSubmit={handleAssemble} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Report Context Title</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Structural Template Base Model</label>
            <select
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
            >
              {templates.map(t => (
                <option key={t.id} value={t.id}>{t.name} ({t.styleCode})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6">
          <div className="flex items-center gap-2 mb-4 text-blue-400 font-medium text-sm">
            <Sparkles size={16} />
            <span>Dynamic Unstructured Document Layer (MongoDB Execution Pipeline)</span>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Section Block Title</label>
              <input
                type="text"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                value={sectionTitle}
                onChange={(e) => setSectionTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Text Content Document Field (Vector Indexed)</label>
              <textarea
                rows={6}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors font-sans"
                value={sectionContent}
                onChange={(e) => setSectionContent(e.target.value)}
              ></textarea>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-800">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium px-6 py-3 rounded-xl text-sm transition-all"
          >
            <Save size={18} />
            {loading ? 'Executing Distributed Commit...' : 'Generate and Persist Report'}
          </button>
        </div>
      </form>
    </div>
  );
}
