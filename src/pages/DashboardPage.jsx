import React from 'react';
import { BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import API from '../api.js';
import StatCard from '../components/StatCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const DashboardPage = ({ dark, setDark, onLogout }) => {
  const [stats, setStats] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  React.useEffect(() => {
    let cancelled = false;
    const fetchStats = async () => {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const res = await API.get('/stats/pipeline');
          if (!cancelled) {
            setStats(Object.entries(res.data).map(([status, count]) => ({ status, count })));
            setLoading(false);
          }
          return;
        } catch (err) {
          if (attempt < 3) { setSlowLoad(true); await new Promise(r => setTimeout(r, 15000)); }
          else { setLoading(false); }
        }
      }
    };
    fetchStats();
    return () => { cancelled = true; };
  }, []);

  const barData = stats.map(s => ({ name: s.status, count: s.count }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">{new Date().toLocaleDateString()}</p>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-32" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(140px,auto)]">
          {stats.map((s, i) => (
            <StatCard key={s.status} label={s.status} value={s.count} change={null} Icon={BarChart2} />
          ))}
        </div>
      )}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition-all duration-200">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Pipeline Overview</h3>
        {barData.length === 0 ? (
          <div className="h-[240px] flex flex-col items-center justify-center text-center gap-2">
            <BarChart2 size={28} className="text-slate-300 dark:text-slate-600" />
            <p className="text-sm text-slate-400 dark:text-slate-500">Not enough data yet -- check back after a few entries</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }} />
              <Bar dataKey="count" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
      {toast && (
        <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${toastColorClass}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
