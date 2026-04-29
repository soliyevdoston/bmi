import { useMemo, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronLeft, RotateCcw } from 'lucide-react';
import { getTestById } from '../data/tests.js';
import { useProgress } from '../hooks/useProgress.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function TestDetail() {
  const { id } = useParams();
  const test = getTestById(id);
  const { saveTestResult } = useProgress();

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!test) return <Navigate to="/testlar" replace />;

  const score = useMemo(() => {
    return test.questions.reduce((acc, q, qi) => {
      const sel = answers[qi];
      if (sel == null) return acc;
      return q.options[sel]?.correct ? acc + 1 : acc;
    }, 0);
  }, [answers, test.questions]);

  const handleSubmit = () => {
    setSubmitted(true);
    saveTestResult(test.id, score, test.questions.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const allAnswered =
    Object.keys(answers).length === test.questions.length;

  return (
    <div className="page">
      <Link to="/testlar" className="btn-back">
        <ChevronLeft size={14} strokeWidth={1.5} />
        Testlar ro'yxatiga
      </Link>

      <article className="detail">
        <header className="detail-header">
          <div className="module-num" style={{ marginBottom: 8 }}>TEST</div>
          <h1>{test.title}</h1>
          <p style={{ color: 'var(--fg-muted)', marginTop: 8 }}>
            {test.description}
          </p>
        </header>

        {submitted && (
          <div className="test-result" style={{ marginBottom: 32 }}>
            <div className="test-result-score">
              {score}/{test.questions.length}
            </div>
            <div className="test-result-label">
              {score === test.questions.length
                ? "A'lo natija — barchasi to'g'ri!"
                : score >= test.questions.length * 0.7
                ? "Yaxshi natija. Xato javoblarni ko'rib chiqing."
                : "Mavzuni qaytadan o'rganib, qayta urinib ko'ring."}
            </div>
            <button className="btn btn-secondary" onClick={handleReset}>
              <RotateCcw size={15} strokeWidth={1.5} /> Qayta ishlash
            </button>
          </div>
        )}

        {test.questions.map((q, qi) => (
          <div className="test-question" key={qi}>
            <div className="test-question-num">SAVOL {qi + 1}</div>
            <h3>{q.q}</h3>
            <div className="test-options">
              {q.options.map((opt, oi) => {
                const selected = answers[qi] === oi;
                let cls = 'test-option';
                if (submitted) {
                  if (opt.correct) cls += ' correct';
                  else if (selected) cls += ' incorrect';
                } else if (selected) {
                  cls += ' selected';
                }
                return (
                  <button
                    key={oi}
                    className={cls}
                    disabled={submitted}
                    onClick={() => setAnswers({ ...answers, [qi]: oi })}
                  >
                    <span className="test-option-letter">{LETTERS[oi]}</span>
                    <span>{opt.t}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {!submitted && (
          <div style={{ paddingTop: 8 }}>
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={!allAnswered}
            >
              Tekshirish ({Object.keys(answers).length}/{test.questions.length})
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
