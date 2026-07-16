import React from 'react';
import { Sun, Moon } from 'lucide-react';

const Header = ({ dark, setDark, onLogout }) => {
  const today = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  const displayName = localStorage.getItem('display_name') || 'User';
  return (
    <header className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Hello, {displayName}</h1>
      <div className="flex items-center gap-4">
        <button
          aria-label="Toggle dark mode"
          onClick={() => setDark(d => !d)}
          className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          aria-label="Log out"
          onClick={onLogout}
          className="px-3 py-1 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          Log out
        </button>
      </div>
    </header>
  );
};

export default Header;
