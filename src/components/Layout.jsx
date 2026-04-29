import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import { Menu } from 'lucide-react';

export default function Layout() {
  const [open, setOpen] = useState(false);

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
        <Outlet />
      </main>
    </div>
  );
}
