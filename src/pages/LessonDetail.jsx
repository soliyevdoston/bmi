import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, ArrowRight, AlertCircle } from 'lucide-react';
import { lessons, getLessonById } from '../data/lessons.js';
import { useProgress } from '../hooks/useProgress.js';

const ICON = { size: 14, strokeWidth: 1.5 };

export default function LessonDetail() {
  const { id } = useParams();
  const lesson = getLessonById(id);
  const { completedLessons, completeLesson } = useProgress();

  if (!lesson) return <Navigate to="/darslar" replace />;

  const done = completedLessons.includes(lesson.id);
  const idx = lessons.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;

  return (
    <div className="page">
      <Link to="/darslar" className="btn-back">
        <ChevronLeft size={14} strokeWidth={1.5} />
        Darslar ro'yxatiga
      </Link>

      <article className="detail">
        <header className="detail-header">
          <div className="module-num" style={{ marginBottom: 8 }}>
            MODUL {lesson.number}
          </div>
          <h1>{lesson.title}</h1>
          <p style={{ color: 'var(--fg-muted)', marginTop: 8 }}>{lesson.summary}</p>
          <div className="detail-meta" style={{ marginTop: 16 }}>
            <span className="detail-meta-item">{lesson.duration}</span>
            <span>·</span>
            <span className="detail-meta-item">{lesson.level}</span>
            {done && (
              <>
                <span>·</span>
                <span
                  className="detail-meta-item"
                  style={{ color: 'var(--fg)' }}
                >
                  <Check {...ICON} /> Yakunlangan
                </span>
              </>
            )}
          </div>
        </header>

        <section className="section">
          <h2>
            <span className="num">1</span> Muammoli vaziyat
          </h2>
          <h3>{lesson.problem.title}</h3>
          <p>{lesson.problem.context}</p>
        </section>

        <section className="section">
          <h2>
            <span className="num">2</span> Tahlil
          </h2>
          <p>Muammoni hal qilish uchun avval uni tushunib chiqamiz:</p>
          <ul>
            {lesson.analysis.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2>
            <span className="num">3</span> Nazariy ma'lumot
          </h2>
          {lesson.theory.map((t, i) => (
            <div key={i}>
              <h3>{t.h}</h3>
              <p>{t.body}</p>
            </div>
          ))}
        </section>

        {lesson.example && (
          <section className="section">
            <h2>
              <span className="num">4</span> Misol
            </h2>
            {lesson.example.html && (
              <>
                <h3>HTML</h3>
                <pre><code>{lesson.example.html}</code></pre>
              </>
            )}
            {lesson.example.css && (
              <>
                <h3>CSS</h3>
                <pre><code>{lesson.example.css}</code></pre>
              </>
            )}
            {lesson.example.js && (
              <>
                <h3>JavaScript</h3>
                <pre><code>{lesson.example.js}</code></pre>
              </>
            )}
          </section>
        )}

        <section className="section">
          <h2>
            <span className="num">5</span> Amaliy vazifa
          </h2>
          <h3>{lesson.task.title}</h3>
          <p>Quyidagi talablarga javob beradigan yechim yozing:</p>
          <ul>
            {lesson.task.requirements.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
          <div className="callout" style={{ marginTop: 16 }}>
            <div className="callout-title">
              <AlertCircle size={12} strokeWidth={1.5} /> Maslahat
            </div>
            <p>
              Yechimni Kod muharririda yozib sinab ko'ring. Tayyor bo'lgach,
              quyidagi tugmani bosing — modul yakunlanadi.
            </p>
          </div>
        </section>

        <section className="section">
          <h2>
            <span className="num">6</span> Reflektsiya
          </h2>
          <p>O'rganganlaringizni mustahkamlash uchun savollar:</p>
          <ul>
            {lesson.reflection.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </section>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          {!done && (
            <button
              className="btn btn-primary"
              onClick={() => completeLesson(lesson.id)}
            >
              <Check size={16} strokeWidth={1.5} /> Modulni yakunlash
            </button>
          )}
          <Link to="/muharrir" className="btn btn-secondary">
            Kod muharririga
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>

        <nav className="lesson-nav">
          {prev ? (
            <Link to={`/darslar/${prev.id}`} className="lesson-nav-item">
              <ChevronLeft size={14} strokeWidth={1.5} />
              <div>
                <div className="lesson-nav-label">Oldingi modul</div>
                <div className="lesson-nav-title">{prev.title}</div>
              </div>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/darslar/${next.id}`} className="lesson-nav-item lesson-nav-next">
              <div>
                <div className="lesson-nav-label">Keyingi modul</div>
                <div className="lesson-nav-title">{next.title}</div>
              </div>
              <ChevronRight size={14} strokeWidth={1.5} />
            </Link>
          ) : <div />}
        </nav>
      </article>
    </div>
  );
}
