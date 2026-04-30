import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Command, ArrowUpRight, X } from 'lucide-react';
import { lessons } from '../data/lessons.js';
import { problems } from '../data/problems.js';
import { tests } from '../data/tests.js';

const ROUTE_TITLES = {
  '/': 'Bosh sahifa',
  '/darslar': 'Darslar',
  '/muammolar': 'Muammoli vaziyatlar',
  '/muharrir': 'Kod muharriri',
  '/testlar': 'Testlar',
  '/statistika': 'Statistika',
  '/metodika': 'Metodika konsepsiyasi'
};

function getCrumbs(pathname) {
  if (ROUTE_TITLES[pathname]) {
    return [{ label: ROUTE_TITLES[pathname] }];
  }
  if (pathname.startsWith('/darslar/')) {
    const id = pathname.split('/')[2];
    const l = lessons.find((x) => x.id === id);
    return [
      { label: 'Darslar', to: '/darslar' },
      { label: l ? l.title : 'Modul' }
    ];
  }
  if (pathname.startsWith('/muammolar/')) {
    const id = pathname.split('/')[2];
    const p = problems.find((x) => x.id === id);
    return [
      { label: 'Muammoli vaziyatlar', to: '/muammolar' },
      { label: p ? p.title : 'Vaziyat' }
    ];
  }
  if (pathname.startsWith('/testlar/')) {
    const id = pathname.split('/')[2];
    const t = tests.find((x) => x.id === id);
    return [
      { label: 'Testlar', to: '/testlar' },
      { label: t ? t.title : 'Test' }
    ];
  }
  return [{ label: 'Bosh sahifa' }];
}

const SEARCH_INDEX = [
  ...lessons.map((l) => ({
    type: 'Modul',
    title: l.title,
    sub: l.summary,
    to: `/darslar/${l.id}`
  })),
  ...problems.map((p) => ({
    type: 'Vaziyat',
    title: p.title,
    sub: p.module,
    to: `/muammolar/${p.id}`
  })),
  ...tests.map((t) => ({
    type: 'Test',
    title: t.title,
    sub: t.description,
    to: `/testlar/${t.id}`
  }))
];

export default function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const crumbs = useMemo(() => getCrumbs(location.pathname), [location.pathname]);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);
  const wrapRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.sub.toLowerCase().includes(q) ||
        it.type.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  // ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // close on click outside
  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // reset highlight when results change
  useEffect(() => setActiveIdx(0), [query]);

  const handleKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const r = results[activeIdx];
      if (r) {
        navigate(r.to);
        setOpen(false);
        setQuery('');
      }
    }
  };

  return (
    <header className="topbar">
      <nav className="crumbs" aria-label="Breadcrumb">
        {crumbs.map((c, i) => (
          <span key={i} className="crumb">
            {c.to ? (
              <Link to={c.to}>{c.label}</Link>
            ) : (
              <span className="crumb-current">{c.label}</span>
            )}
            {i < crumbs.length - 1 && <span className="crumb-sep">/</span>}
          </span>
        ))}
      </nav>

      <div className="search-wrap" ref={wrapRef}>
        <div className={`search${open ? ' open' : ''}`}>
          <Search size={14} strokeWidth={1.5} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Modul, vaziyat yoki testni qidirish..."
            spellCheck={false}
          />
          {query ? (
            <button
              className="search-clear"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Tozalash"
            >
              <X size={12} strokeWidth={1.5} />
            </button>
          ) : (
            <span className="kbd">
              <Command size={11} strokeWidth={1.5} />K
            </span>
          )}
        </div>

        {open && query && (
          <div className="search-pop">
            {results.length === 0 ? (
              <div className="search-empty">Hech narsa topilmadi</div>
            ) : (
              results.map((r, i) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className={`search-item${i === activeIdx ? ' active' : ''}`}
                  onClick={() => {
                    setOpen(false);
                    setQuery('');
                  }}
                  onMouseEnter={() => setActiveIdx(i)}
                >
                  <div className="search-item-type">{r.type}</div>
                  <div className="search-item-body">
                    <div className="search-item-title">{r.title}</div>
                    <div className="search-item-sub">{r.sub}</div>
                  </div>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </header>
  );
}
