import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { reportAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadialBarChart, RadialBar } from 'recharts';
import { ChevronLeft, Database, Server, Terminal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ReportPreview() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, role } = useAuth();

  useEffect(() => {
    reportAPI.getReportDetails(id, { username: user, role })
      .then(res => { setData(res.data); setLoading(false); })
      .catch(() => { setError('Unable to locate targeted structural database mappings.'); setLoading(false); });
  }, [id, user, role]);

  if (loading) return <div className="text-slate-400 font-mono text-sm animate-pulse p-4">Performing asynchronous multi-service aggregate join operations...</div>;
  if (error || !data) return <div className="text-rose-400 font-mono p-4 border border-rose-900 rounded-xl bg-rose-950/20">{error}</div>;

  const contentText = data.content?.content || '';
  const words = contentText.trim() ? contentText.trim().split(/\s+/) : [];
  const sentences = contentText.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  const paragraphs = contentText.split(/\n+/).filter((part) => part.trim().length > 0);
  const longWords = words.filter((word) => word.replace(/[^a-zA-Z]/g, '').length >= 8);
  const metrics = [
    { name: 'Words', value: words.length },
    { name: 'Sentences', value: sentences.length },
    { name: 'Paragraphs', value: paragraphs.length || 1 },
    { name: 'Long Terms', value: longWords.length },
  ];
  const density = [
    { name: 'Core Terms', value: Math.max(words.length - longWords.length, 1), fill: '#2563eb' },
    { name: 'Complex Terms', value: Math.max(longWords.length, 1), fill: '#10b981' },
  ];
  const readability = [
    { name: 'Readability', value: Math.min(100, Math.max(24, Math.round(100 - (longWords.length / Math.max(words.length, 1)) * 120))), fill: '#3b82f6' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link to="/history" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors">
        <ChevronLeft size={14} /> Back to Relational Audit Trail
      </Link>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-1">Unified Polyglot Data Packet View</span>
          <h2 className="text-2xl font-bold text-white tracking-tight">{data.metadata?.title}</h2>
        </div>
      </div>

      <div className="bg-white text-slate-900 p-10 rounded-2xl shadow-2xl space-y-8 min-h-[400px]">
        <div className="border-b-2 border-slate-900 pb-6 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight text-slate-900">{data.metadata?.title}</h1>
            <p className="text-xs font-mono text-slate-500 mt-1">Architecture Base ID Template Model: {data.metadata?.templateName}</p>
          </div>
          <div className="text-right text-xs font-mono text-slate-400">
            <p>Date Generated: {new Date(data.metadata?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-2">{data.content?.sectionTitle}</h3>
          <p className="text-slate-700 leading-relaxed text-justify text-sm whitespace-pre-line">{data.content?.content}</p>
        </div>

        <div className="border-t border-slate-200 pt-8">
          <h3 className="text-lg font-bold text-slate-900 mb-5">Report Data Analysis</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-bold uppercase text-slate-500 mb-3">Content Metrics</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                    <YAxis stroke="#475569" fontSize={10} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-bold uppercase text-slate-500 mb-3">Term Density</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={density} dataKey="value" nameKey="name" outerRadius={78} label>
                      {density.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-bold uppercase text-slate-500 mb-3">Readability Score</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart innerRadius="55%" outerRadius="90%" data={readability} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={10} background />
                    <Tooltip />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-3xl font-black text-slate-900 font-mono">{readability[0].value}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 font-mono">
          <Terminal size={14} className="text-blue-500" />
          <span>Distributed Microservice Orchestration Diagnostics Matrix</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2">
            <div className="flex items-center gap-1.5 text-blue-400 font-semibold"><Database size={12} /> SQL Relational Segment (PostgreSQL)</div>
            <p className="text-slate-500">Source Table: `generated_reports`</p>
            <p className="text-slate-300 text-ellipsis overflow-hidden">Payload: {JSON.stringify(data.metadata)}</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold"><Server size={12} /> NoSQL Data Store Segment (MongoDB)</div>
            <p className="text-slate-500">Source Collection: `report_contents`</p>
            <p className="text-slate-300 text-ellipsis overflow-hidden">Payload: {JSON.stringify(data.content)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
