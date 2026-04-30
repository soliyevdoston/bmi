import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import { Menu } from 'lucide-react';

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="app">
      <button
        className="menu-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menyu"
      >
        <Menu size={18} strokeWidth={1.5} />
      </button>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <main className="main">
        <Topbar />
        <Outlet />
      </main>
    </div>
  );
}
