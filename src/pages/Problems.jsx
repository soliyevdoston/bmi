import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Gauge } from 'lucide-react';
import { problems } from '../data/problems.js';
import { useProgress } from '../hooks/useProgress.js';

const ICON = { size: 13, strokeWidth: 1.5 };

export default function Problems() {
  const { completedProblems } = useProgress();
  const [difficulty, setDifficulty] = useState('all');
  const [module, setModule] = useState('all');

  const modules = useMemo(
    () => Array.from(new Set(problems.map((p) => p.module))),
    []
  );
  const difficulties = useMemo(
    () => Array.from(new Set(problems.map((p) => p.difficulty))),
    []
  );

  const filtered = problems.filter(
    (p) =>
      (difficulty === 'all' || p.difficulty === difficulty) &&
      (module === 'all' || p.module === module)
  );

  return (
    <div className="page">
      <header className="page-header">
        <h1>Muammoli vaziyatlar</h1>
        <p>
          Real loyihalardan olingan muammolar. Har birida vaziyat tavsifi,
          talablar va maslahatlar mavjud. Yechimingizni Kod muharririda sinab ko'ring.
        </p>
      </header>

      <div className="filters">
        <div className="filter-group">
          <span className="filter-label">Daraja:</span>
          <button
            className={`filter-chip${difficulty === 'all' ? ' active' : ''}`}
            onClick={() => setDifficulty('all')}
          >
            Barchasi
          </button>
          {difficulties.map((d) => (
            <button
              key={d}
              className={`filter-chip${difficulty === d ? ' active' : ''}`}
              onClick={() => setDifficulty(d)}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="filter-group">
          <span className="filter-label">Modul:</span>
          <button
            className={`filter-chip${module === 'all' ? ' active' : ''}`}
            onClick={() => setModule('all')}
          >
            Barchasi
          </button>
          {modules.map((m) => (
            <button
              key={m}
              className={`filter-chip${module === m ? ' active' : ''}`}
              onClick={() => setModule(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>Tanlangan filtrlar bo'yicha muammo topilmadi.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {filtered.map((p) => {
            const done = completedProblems.includes(p.id);
            return (
              <Link
                key={p.id}
                to={`/muammolar/${p.id}`}
                className="module-card"
              >
                <div className="module-card-head">
                  <span className="module-num">Vaziyat {p.number}</span>
                  <span className={`module-status${done ? ' done' : ''}`}>
                    {done ? 'Yechilgan' : 'Yechilmagan'}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.context.slice(0, 140)}…</p>
                <div className="module-meta">
                  <span className="module-meta-item">
                    <Layers {...ICON} /> {p.module}
                  </span>
                  <span className="module-meta-item">
                    <Gauge {...ICON} /> {p.difficulty}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
