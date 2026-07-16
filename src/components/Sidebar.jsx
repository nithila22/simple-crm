import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, PieChart } from 'lucide-react';

const navClass = ({ isActive }) =>
  isActive
    ? 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium bg-sky-500 text-white shadow-lg shadow-sky-500/30 transition-all duration-200'
    : 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800';

const Sidebar = () => (
  <aside className="w-56 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col p-4 fixed h-full z-10">
    <div className="flex items-center gap-2 px-2 mb-6">
      <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/30">
        <span className="text-white text-sm font-bold">A</span>
      </div>
      <span className="font-bold text-lg bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">CRMApp</span>
    </div>
    <nav className="flex-1 space-y-1">
      <NavLink to="/dashboard" className={navClass}>
        <LayoutDashboard size={16} /> Dashboard
      </NavLink>
      <NavLink to="/contacts" className={navClass}>
        <Users size={16} /> Contacts
      </NavLink>
      <NavLink to="/pipeline" className={navClass}>
        <PieChart size={16} /> Pipeline
      </NavLink>
    </nav>
  </aside>
);

export default Sidebar;
