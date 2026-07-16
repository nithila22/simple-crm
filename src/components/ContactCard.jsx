import React from 'react';
import { Users, Phone, Mail, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusBadge = {
  Lead: 'bg-sky-50 text-sky-700',
  Prospect: 'bg-emerald-50 text-emerald-700',
  Customer: 'bg-amber-50 text-amber-700',
  Churned: 'bg-red-50 text-red-700'
};

const ContactCard = ({ contact, index }) => {
  const badgeClass = statusBadge[contact.status] || 'bg-slate-50 text-slate-700';
  return (
    <Link
      to={`/contacts/${contact.id}`}
      style={{ animationDelay: `${index * 40}ms` }}
      className="animate-fade-in-up bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-4 flex items-center justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-sky-500 to-cyan-500">
          <Users size={18} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">{contact.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{contact.company || 'No company'}</p>
        </div>
      </div>
      <span className={badgeClass + ' text-xs font-medium px-2 py-0.5 rounded'}>{contact.status}</span>
    </Link>
  );
};

export default ContactCard;
