import { useState } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { useUser } from '../hooks/useUser.js';

export default function Login() {
  const { user, login } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [group, setGroup] = useState('');
  const [error, setError] = useState('');

  if (user) {
    const to = location.state?.from || '/';
    return <Navigate to={to} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Ism kamida 2 ta belgidan iborat bo'lishi kerak");
      return;
    }
    login({ name, group });
    const to = location.state?.from || '/';
    navigate(to, { replace: true });
  };

  return (
    <div className="auth">
      <div className="auth-bg" aria-hidden />
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-mark">{'</>'}</div>
          <div>
            <h1>WebMuammo</h1>
            <p>Muammoli ta'lim platformasi</p>
          </div>
        </div>

        <div className="auth-head">
          <h2>Tizimga kirish</h2>
          <p>Davom etish uchun ma'lumotlaringizni kiriting.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Ism va familiya</span>
            <input
              className="input"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="Akmal Karimov"
            />
          </label>

          <label className="field">
            <span className="field-label">
              Guruh <span className="field-hint">(ixtiyoriy)</span>
            </span>
            <input
              className="input"
              type="text"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              placeholder="masalan, BMI 4-21"
            />
          </label>

          {error && <div className="field-error">{error}</div>}

          <button type="submit" className="btn btn-primary auth-submit">
            Kirish
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </form>

        <div className="auth-foot">
          <Lock size={12} strokeWidth={1.5} />
          <span>
            Ma'lumotlar faqat sizning brauzeringizda saqlanadi. Server yo'q,
            parol yo'q — bu lokal o'quv platformasi.
          </span>
        </div>
      </div>
    </div>
  );
}
