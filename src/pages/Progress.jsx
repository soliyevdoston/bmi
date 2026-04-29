import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useProgress } from '../hooks/useProgress.js';
import { lessons } from '../data/lessons.js';
import { problems } from '../data/problems.js';
import { tests } from '../data/tests.js';

export default function Progress() {
  const { completedLessons, completedProblems, testResults, points, reset } =
    useProgress();

  const lessonsPct = Math.round((completedLessons.length / lessons.length) * 100);
  const problemsPct = Math.round((completedProblems.length / problems.length) * 100);
  const testsTaken = Object.keys(testResults).length;
  const testsPct = Math.round((testsTaken / tests.length) * 100);

  const handleReset = () => {
    if (confirm("Barcha statistika tozalansinmi? Bu amalni bekor qilib bo'lmaydi.")) {
      reset();
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Statistika</h1>
        <p>Sizning o'qish jarayoningiz va yutuqlaringiz.</p>
      </header>

      <section style={{ marginBottom: 40 }}>
        <h2 className="section-title">Umumiy ko'rinish</h2>
        <div className="progress-grid">
          <div className="progress-cell">
            <div className="stat-num">{points}</div>
            <div className="stat-label">Jami ball</div>
          </div>
          <div className="progress-cell">
            <div className="stat-num">{completedLessons.length}<span style={{ color: 'var(--fg-faint)', fontSize: 16 }}> / {lessons.length}</span></div>
            <div className="stat-label">Modul</div>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${lessonsPct}%` }} />
            </div>
          </div>
          <div className="progress-cell">
            <div className="stat-num">{completedProblems.length}<span style={{ color: 'var(--fg-faint)', fontSize: 16 }}> / {problems.length}</span></div>
            <div className="stat-label">Vaziyat</div>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${problemsPct}%` }} />
            </div>
          </div>
          <div className="progress-cell">
            <div className="stat-num">{testsTaken}<span style={{ color: 'var(--fg-faint)', fontSize: 16 }}> / {tests.length}</span></div>
            <div className="stat-label">Test</div>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${testsPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2 className="section-title">Modullar</h2>
        <div className="progress-list">
          {lessons.map((l) => {
            const done = completedLessons.includes(l.id);
            return (
              <Link
                key={l.id}
                to={`/darslar/${l.id}`}
                className="progress-row"
                style={{ textDecoration: 'none' }}
              >
                <span className="name">{l.number}. {l.title}</span>
                <span className="score">
                  {done ? 'Yakunlandi' : 'Boshlanmagan'}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2 className="section-title">Test natijalari</h2>
        {testsTaken === 0 ? (
          <p style={{ color: 'var(--fg-subtle)' }}>
            Hali test topshirmadingiz. <Link to="/testlar" style={{ borderBottom: '1px solid var(--fg)' }}>Testlarga o'tish</Link>.
          </p>
        ) : (
          <div className="progress-list">
            {tests.map((t) => {
              const r = testResults[t.id];
              return (
                <Link
                  key={t.id}
                  to={`/testlar/${t.id}`}
                  className="progress-row"
                  style={{ textDecoration: 'none' }}
                >
                  <span className="name">{t.title}</span>
                  <span className="score">
                    {r ? `${r.score}/${r.total}` : "—"}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h2 className="section-title">Sozlamalar</h2>
        <button className="btn btn-secondary" onClick={handleReset}>
          <Trash2 size={15} strokeWidth={1.5} /> Statistikani tozalash
        </button>
      </section>
    </div>
  );
}
