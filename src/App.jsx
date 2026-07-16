import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ContactsListPage from './pages/ContactsListPage.jsx';
import ContactDetailPage from './pages/ContactDetailPage.jsx';
import AddContactPage from './pages/AddContactPage.jsx';
import EditContactPage from './pages/EditContactPage.jsx';
import PipelinePage from './pages/PipelinePage.jsx';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';

const PrivateRoute = ({ children }) => {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
};

const Layout = ({ children, dark, setDark, onLogout }) => (
  <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
    <Sidebar />
    <main className="ml-56 flex-1 p-6 overflow-auto">
      <Header dark={dark} setDark={setDark} onLogout={onLogout} />
      <div className="animate-fade-in-up">{children}</div>
    </main>
  </div>
);

export default function App() {
  const navigate = useNavigate();
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark');

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const onLogout = () => {
    ['token','display_name','user_id','user_email'].forEach(k => localStorage.removeItem(k));
    navigate('/login');
  };

  const pageProps = { dark, setDark, onLogout };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage {...pageProps} />} />
        <Route path="/register" element={<RegisterPage {...pageProps} />} />
        <Route path="/dashboard" element={<PrivateRoute><Layout {...pageProps}><DashboardPage {...pageProps} /></Layout></PrivateRoute>} />
        <Route path="/contacts" element={<PrivateRoute><Layout {...pageProps}><ContactsListPage {...pageProps} /></Layout></PrivateRoute>} />
        <Route path="/contacts/add" element={<PrivateRoute><Layout {...pageProps}><AddContactPage {...pageProps} /></Layout></PrivateRoute>} />
        <Route path="/contacts/:id" element={<PrivateRoute><Layout {...pageProps}><ContactDetailPage {...pageProps} /></Layout></PrivateRoute>} />
        <Route path="/contacts/:id/edit" element={<PrivateRoute><Layout {...pageProps}><EditContactPage {...pageProps} /></Layout></PrivateRoute>} />
        <Route path="/pipeline" element={<PrivateRoute><Layout {...pageProps}><PipelinePage {...pageProps} /></Layout></PrivateRoute>} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
