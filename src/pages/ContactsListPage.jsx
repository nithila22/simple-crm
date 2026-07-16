import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import API from '../api.js';
import ContactCard from '../components/ContactCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const ContactsListPage = ({ dark, setDark, onLogout }) => {
  const [contacts, setContacts] = React.useState([]);
  const [search, setSearch] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [slowLoad, setSlowLoad] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  React.useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const res = await API.get('/contacts');
          if (!cancelled) {
            setContacts((Array.isArray(res.data) ? res.data : (res.data?.items || res.data?.items || res.data?.entries || res.data?.results || [])) || []);
            setLoading(false);
          }
          return;
        } catch (err) {
          if (attempt < 3) { setSlowLoad(true); await new Promise(r => setTimeout(r, 15000)); }
          else { setLoading(false); }
        }
      }
    };
    fetch();
    return () => { cancelled = true; };
  }, []);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.company && c.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Contacts</h2>
        <Link to="/contacts/add" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white font-medium bg-sky-600 hover:bg-sky-700 active:scale-[0.97] shadow-lg shadow-sky-500/25 transition-all duration-150">
          <Plus size={16} /> Add Contact
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contacts..." className="input pl-10" />
        </div>
      </div>
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-16" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-8 text-slate-500 dark:text-slate-400">
          <Search size={32} className="mx-auto mb-2" />
          <p>No results found</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((c, idx) => (
            <ContactCard key={c.id} contact={c} index={idx} />
          ))}
        </div>
      )}
      {toast && (
        <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${toastColorClass}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default ContactsListPage;
