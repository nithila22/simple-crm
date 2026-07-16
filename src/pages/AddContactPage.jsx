import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import API from '../api.js';

const AddContactPage = ({ dark, setDark, onLogout }) => {
  const navigate = useNavigate();
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', company: '', status: 'Lead' });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [toast, setToast] = React.useState(null);
  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name) { setError('Name is required'); return; }
    setLoading(true);
    try {
      await API.post('/contacts', form);
      setToast({ msg: 'Contact added', type: 'success' });
      setTimeout(() => navigate('/contacts'), 1500);
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to add contact';
      setError(msg);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Add Contact</h2>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Jane Doe" className="input" required />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="e.g. jane@example.com" className="input" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +1 555 1234" className="input" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Company</label>
          <input name="company" value={form.company} onChange={handleChange} placeholder="e.g. Acme Corp" className="input" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className="input">
            <option>Lead</option>
            <option>Prospect</option>
            <option>Customer</option>
            <option>Churned</option>
          </select>
        </div>
        {error && (
          <div className="flex items-center text-sm text-red-600">
            <AlertCircle size={16} className="mr-1" /> {error}
          </div>
        )}
        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium active:scale-[0.97] transition-all duration-150">
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={() => navigate('/contacts')} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-600">
            Cancel
          </button>
        </div>
      </form>
      {toast && (
        <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${toastColorClass}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default AddContactPage;
