import React from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Calendar, Phone, Mail, Building2 } from 'lucide-react';
import API from '../api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const ContactDetailPage = ({ dark, setDark, onLogout }) => {
  const { id } = useParams();
  const [contact, setContact] = React.useState(null);
  const [notes, setNotes] = React.useState([]);
  const [interactions, setInteractions] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [toast, setToast] = React.useState(null);
  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  React.useEffect(() => {
    let cancelled = false;
    const fetchAll = async () => {
      try {
        const [cRes, nRes, iRes] = await Promise.all([
          API.get(`/contacts/${id}`),
          API.get(`/contacts/${id}/notes`),
          API.get(`/contacts/${id}/interactions`)
        ]);
        if (!cancelled) {
          setContact(cRes.data);
          setNotes((Array.isArray(nRes.data) ? nRes.data : (nRes.data?.items || nRes.data?.items || nRes.data?.entries || nRes.data?.results || [])) || nRes.data || []);
          setInteractions((Array.isArray(iRes.data) ? iRes.data : (iRes.data?.items || iRes.data?.items || iRes.data?.entries || iRes.data?.results || [])) || iRes.data || []);
          setLoading(false);
        }
      } catch (err) {
        setToast({ msg: 'Failed to load data', type: 'error' });
        setLoading(false);
      }
    };
    fetchAll();
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <div className="skeleton h-16" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{contact.name}</h2>
        <span className={`badge ${contact.status === 'Lead' ? 'bg-sky-50 text-sky-700' : 'bg-slate-50 text-slate-700'}`}>{contact.status}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-4">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Details</h3>
          <p className="flex items-center gap-2"><Mail size={16} /> {contact.email || 'N/A'}</p>
          <p className="flex items-center gap-2"><Phone size={16} /> {contact.phone || 'N/A'}</p>
          <p className="flex items-center gap-2"><Building2 size={16} /> {contact.company || 'N/A'}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-4">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Recent Interactions</h3>
          {interactions.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No interactions yet</p>
          ) : (
            <ul className="space-y-2">
              {interactions.map((int, idx) => (
                <li key={int.id} className="flex items-center gap-2">
                  <Calendar size={14} /> {int.type} on {int.date}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-4">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Notes</h3>
        {notes.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400">No notes yet</p>
        ) : (
          <ul className="space-y-2">
            {notes.map((note, idx) => (
              <li key={note.id} className="flex items-start gap-2">
                <Clock size={14} />
                <div>
                  <p className="text-sm text-slate-900 dark:text-white">{note.content}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(note.timestamp).toLocaleString()}</p>
                </div>
              </li>
            ))}
          </ul>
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

export default ContactDetailPage;
