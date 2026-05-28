import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FilePlus, Search, History, BarChart3, LogOut, FileText } from 'lucide-react';

export default function MainLayout() {
  const { logout, user, role } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'MANAGER', 'USER'] },
    { name: 'Generate Report', path: '/generate', icon: FilePlus, roles: ['ADMIN', 'MANAGER', 'USER'] },
    { name: 'AI Semantic Search', path: '/search', icon: Search, roles: ['ADMIN', 'MANAGER'] },
    { name: 'Report History', path: '/history', icon: History, roles: ['ADMIN', 'MANAGER', 'USER'] },
    { name: 'System Analytics', path: '/analytics', icon: BarChart3, roles: ['ADMIN', 'MANAGER'] },
  ];

  return (
    <div className="flex h-screen bg-slate-900">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between">
        <div>
          <div className="p-6 flex items-center gap-3 border-b border-slate-800">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <FileText size={20} />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">ReportStudio AI</span>
          </div>
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => {
              if (!item.roles.includes(role)) return null;
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="mb-3 px-2">
            <p className="text-sm font-semibold text-slate-200 truncate">{user}</p>
            <p className="text-xs text-slate-500 font-mono tracking-wider">{role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-rose-950/40 border border-slate-700 hover:border-rose-900 text-slate-300 hover:text-rose-400 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
      <main className="flex-1 bg-slate-950 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
