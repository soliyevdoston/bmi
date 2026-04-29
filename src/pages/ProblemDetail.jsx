import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronLeft, Check, Eye, EyeOff, Lightbulb } from 'lucide-react';
import { getProblemById } from '../data/problems.js';
import { useProgress } from '../hooks/useProgress.js';

export default function ProblemDetail() {
  const { id } = useParams();
  const problem = getProblemById(id);
  const { completedProblems, completeProblem } = useProgress();
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  if (!problem) return <Navigate to="/muammolar" replace />;

  const done = completedProblems.includes(problem.id);

  return (
    <div className="page">
      <Link to="/muammolar" className="btn-back">
        <ChevronLeft size={14} strokeWidth={1.5} />
        Muammolar ro'yxatiga
      </Link>

      <article className="detail">
        <header className="detail-header">
          <div className="module-num" style={{ marginBottom: 8 }}>
            VAZIYAT {problem.number}
          </div>
          <h1>{problem.title}</h1>
          <div className="detail-meta" style={{ marginTop: 16 }}>
            <span className="detail-meta-item">{problem.module}</span>
            <span>·</span>
            <span className="detail-meta-item">{problem.difficulty}</span>
            {done && (
              <>
                <span>·</span>
                <span className="detail-meta-item" style={{ color: 'var(--fg)' }}>
                  <Check size={14} strokeWidth={1.5} /> Yechilgan
                </span>
              </>
            )}
          </div>
        </header>

        <section className="section">
          <h2><span className="num">1</span> Vaziyat</h2>
          <p>{problem.context}</p>
        </section>

        <section className="section">
          <h2><span className="num">2</span> Talablar</h2>
          <ul>
            {problem.requirements.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2><span className="num">3</span> Maslahatlar</h2>
          {!showHints ? (
            <button
              className="btn btn-secondary"
              onClick={() => setShowHints(true)}
            >
              <Lightbulb size={16} strokeWidth={1.5} /> Maslahatlarni ko'rsatish
            </button>
          ) : (
            <ul>
              {problem.hints.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="section">
          <h2><span className="num">4</span> Yechim namunasi</h2>
          <p style={{ color: 'var(--fg-subtle)', fontSize: 14 }}>
            Avval mustaqil yechib ko'ring. Keyin namunaviy yechim bilan solishtiring.
          </p>
          <div style={{ marginTop: 12 }}>
            <button
              className="btn btn-secondary"
              onClick={() => setShowSolution((v) => !v)}
            >
              {showSolution ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
              {showSolution ? "Yashirish" : "Yechimni ko'rsatish"}
            </button>
          </div>
          {showSolution && (
            <pre style={{ marginTop: 16 }}><code>{problem.solution}</code></pre>
          )}
        </section>

        <section className="section">
          <h2><span className="num">5</span> Reflektsiya</h2>
          <p>{problem.reflection}</p>
        </section>

        <div style={{ display: 'flex', gap: 10, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          {!done && (
            <button
              className="btn btn-primary"
              onClick={() => completeProblem(problem.id)}
            >
              <Check size={16} strokeWidth={1.5} /> Yechilgan deb belgilash
            </button>
          )}
          <Link to="/muharrir" className="btn btn-secondary">
            Kod muharririda sinab ko'rish
          </Link>
        </div>
      </article>
    </div>
  );
}
