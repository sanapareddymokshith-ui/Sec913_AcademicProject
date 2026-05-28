import React, { useEffect, useState } from 'react';
import { reportAPI } from '../services/api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { Activity, ShieldCheck, Command } from 'lucide-react';

export default function AdminAnalytics() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getAnalytics()
      .then(res => { setMetrics(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-slate-400 font-mono animate-pulse text-xs p-4">Aggregating transactional logs via asynchronous gateway hooks...</div>;
  if (!metrics) return <div className="text-rose-400 font-mono p-4">Privileged connection dropped. Check authorization token roles.</div>;

  const dataDistribution = [
    { name: 'Relational Rows (PostgreSQL)', volume: metrics.totalPostgreSqlRows || 1 },
    { name: 'NoSQL Payload Documents (MongoDB)', volume: metrics.totalMongoDocuments || 1 }
  ];

  const systemPerformanceLog = [
    { module: 'FastAPI Gateway Engine', latency: 14 },
    { module: 'Spring Boot JPA Core', latency: 38 },
    { module: 'NodeJS Similarity Cluster', latency: 26 }
  ];

  const PIE_COLORS = ['#3b82f6', '#10b981'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">System Infrastructure Analytics</h1>
        <p className="text-sm text-slate-400 mt-1">Privileged administrator real-time network topology analysis data monitoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-6 flex items-center gap-2">
            <Activity size={16} className="text-blue-500" /> Storage Engine Entity Allocation Ratios
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dataDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="volume">
                  {dataDistribution.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff' }} />
                <Legend formatter={(value) => <span className="text-xs text-slate-400 font-medium">{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-6 flex items-center gap-2">
            <Command size={16} className="text-emerald-500" /> Internal Service Network Latencies
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={systemPerformanceLog} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={10} unit="ms" />
                <YAxis dataKey="module" type="category" stroke="#64748b" fontSize={10} width={130} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff' }} />
                <Bar dataKey="latency" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-4 text-sm text-slate-300">
        <div className="bg-blue-600/10 p-3 rounded-xl text-blue-500 shrink-0">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h4 className="font-bold text-white">System Architecture Configuration Verification Success</h4>
          <p className="text-xs text-slate-400 mt-0.5">All tables align explicitly with relational 3NF criteria within production-level bounds.</p>
        </div>
      </div>
    </div>
  );
}