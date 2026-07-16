import React from 'react';
import { Users } from 'lucide-react';

const StatCard = ({ label, value, change, Icon = Users }) => {
  const badgeBg = 'bg-gradient-to-br from-sky-50 to-sky-100 dark:from-sky-900/40 dark:to-sky-900/20';
  const iconColor = 'text-sky-600 dark:text-sky-400';
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
        <div className={badgeBg + ' p-2 rounded-lg'}>
          <Icon size={18} className={iconColor} />
        </div>
      </div>
      <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
      {change && <p className="text-xs text-sky-600 dark:text-sky-400 mt-1">{change}</p>}
    </div>
  );
};

export default StatCard;
