import { Link } from 'react-router-dom';
import { Clock, BarChart2, Check } from 'lucide-react';
import { lessons } from '../data/lessons.js';
import { useProgress } from '../hooks/useProgress.js';

const ICON = { size: 13, strokeWidth: 1.5 };

export default function Lessons() {
  const { completedLessons } = useProgress();

  return (
    <div className="page">
      <header className="page-header">
        <h1>Darslar</h1>
        <p>
          Web-dasturlash bo'yicha modullar. Har bir modul muammoli vaziyat bilan
          boshlanadi va PBL bosqichlari bo'yicha qurilgan.
        </p>
      </header>

      <div className="grid grid-2">
        {lessons.map((lesson) => {
          const done = completedLessons.includes(lesson.id);
          return (
            <Link
              key={lesson.id}
              to={`/darslar/${lesson.id}`}
              className="module-card"
            >
              <div className="module-card-head">
                <span className="module-num">MODUL {lesson.number}</span>
                <span className={`module-status${done ? ' done' : ''}`}>
                  {done ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Check size={11} strokeWidth={2} /> Yakunlandi
                    </span>
                  ) : (
                    'Boshlanmagan'
                  )}
                </span>
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.summary}</p>
              <div className="module-meta">
                <span className="module-meta-item">
                  <Clock {...ICON} /> {lesson.duration}
                </span>
                <span className="module-meta-item">
                  <BarChart2 {...ICON} /> {lesson.level}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
