import { Link } from 'react-router-dom';
import { HelpCircle, Check } from 'lucide-react';
import { tests } from '../data/tests.js';
import { useProgress } from '../hooks/useProgress.js';

const ICON = { size: 13, strokeWidth: 1.5 };

export default function Tests() {
  const { testResults } = useProgress();

  return (
    <div className="page">
      <header className="page-header">
        <h1>Testlar</h1>
        <p>
          Bilimingizni sinab ko'ring. Har bir modul uchun alohida test mavjud.
          Natijalar saqlanadi va statistika sahifasida ko'rinadi.
        </p>
      </header>

      <div className="grid grid-2">
        {tests.map((t) => {
          const result = testResults[t.id];
          return (
            <Link
              key={t.id}
              to={`/testlar/${t.id}`}
              className="module-card"
            >
              <div className="module-card-head">
                <span className="module-num">TEST</span>
                <span className={`module-status${result ? ' done' : ''}`}>
                  {result ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Check size={11} strokeWidth={2} /> {result.score}/{result.total}
                    </span>
                  ) : (
                    'Topshirilmagan'
                  )}
                </span>
              </div>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <div className="module-meta">
                <span className="module-meta-item">
                  <HelpCircle {...ICON} /> {t.questions.length} ta savol
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
