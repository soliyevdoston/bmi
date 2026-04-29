import { Link } from 'react-router-dom';
import { Layers, Gauge, Check } from 'lucide-react';
import { problems } from '../data/problems.js';
import { useProgress } from '../hooks/useProgress.js';

const ICON = { size: 13, strokeWidth: 1.5 };

export default function Problems() {
  const { completedProblems } = useProgress();

  return (
    <div className="page">
      <header className="page-header">
        <h1>Muammoli vaziyatlar</h1>
        <p>
          Real loyihalardan olingan muammolar. Har birida vaziyat tavsifi,
          talablar va maslahatlar mavjud. Yechimingizni Kod muharririda sinab ko'ring.
        </p>
      </header>

      <div className="grid grid-2">
        {problems.map((p) => {
          const done = completedProblems.includes(p.id);
          return (
            <Link
              key={p.id}
              to={`/muammolar/${p.id}`}
              className="module-card"
            >
              <div className="module-card-head">
                <span className="module-num">VAZIYAT {p.number}</span>
                <span className={`module-status${done ? ' done' : ''}`}>
                  {done ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Check size={11} strokeWidth={2} /> Yechilgan
                    </span>
                  ) : (
                    'Yechilmagan'
                  )}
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
    </div>
  );
}
