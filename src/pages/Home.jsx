import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Target,
  Code,
  LineChart,
  Brain,
  WifiOff,
  Languages,
  AlertCircle,
  Search,
  BookOpen,
  Wrench,
  RefreshCw,
  Play,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { lessons } from '../data/lessons.js';
import { problems } from '../data/problems.js';
import { tests } from '../data/tests.js';
import { useProgress } from '../hooks/useProgress.js';

const ICON = { size: 18, strokeWidth: 1.5 };
const STAGE_ICON = { size: 16, strokeWidth: 1.5 };

const PBL_STAGES = [
  { icon: AlertCircle, n: '01', title: 'Muammo', text: "Real loyihadagi vaziyat — talaba duch keladigan amaliy masala bilan tanishtirish." },
  { icon: Search, n: '02', title: 'Tahlil', text: "Muammoning mohiyatini ochish, yetishmayotgan bilimlarni aniqlash." },
  { icon: BookOpen, n: '03', title: 'Nazariya', text: "Yechim uchun zarur bo'lgan minimal nazariy ma'lumot taqdim etiladi." },
  { icon: Wrench, n: '04', title: 'Amaliyot', text: "Talaba kod muharririda yechimni mustaqil yozadi va sinab ko'radi." },
  { icon: RefreshCw, n: '05', title: 'Reflektsiya', text: "Tushunchani mustahkamlash uchun savollar va o'z-o'zini baholash." }
];

const FEATURES = [
  { icon: Target, title: "Muammoga yo'naltirilgan", text: "Har bir mavzu real muammodan boshlanadi — talaba uni hal qilish jarayonida bilim oladi." },
  { icon: Code, title: "Jonli kod muharriri", text: "HTML, CSS va JavaScript kodini brauzerda yozib, natijasini darhol ko'rishingiz mumkin." },
  { icon: LineChart, title: "Progressni kuzatish", text: "Yutuqlaringiz, bajargan vazifalaringiz va testlaringiz tarixi avtomatik saqlanadi." },
  { icon: Brain, title: "Tanqidiy fikrlash", text: "Tayyor javob emas, muammoni tahlil qilish va yechim topish ko'nikmasi rivojlanadi." },
  { icon: WifiOff, title: "Backendsiz ishlaydi", text: "Internet ulanishisiz ham ishlaydi. Barcha ma'lumotlar brauzeringizda saqlanadi." },
  { icon: Languages, title: "O'zbek tilida", text: "Barcha mavzular, muammolar va testlar o'zbek tilida tayyorlangan." }
];

const COMPARE = [
  { aspect: "Boshlang'ich nuqta", traditional: "Nazariya bayoni", pbl: "Real muammoli vaziyat" },
  { aspect: "Talabaning roli", traditional: "Passiv tinglovchi", pbl: "Faol izlanuvchi" },
  { aspect: "O'qituvchining roli", traditional: "Bilim manbai", pbl: "Yo'lboshchi (facilitator)" },
  { aspect: "Bilim olish jarayoni", traditional: "Tayyor materialni yodlash", pbl: "Muammoni hal qilish davomida o'rganish" },
  { aspect: "Baholash", traditional: "Bilimni qayta ishlab chiqarish", pbl: "Yechim sifati va jarayon" },
  { aspect: "Esda saqlash darajasi", traditional: "Past — kontekstdan ajralgan", pbl: "Yuqori — kontekstda o'rganilgan" }
];

function HeroMock() {
  return (
    <svg
      className="hero-mock"
      viewBox="0 0 420 280"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Platforma interfeysi tasviri"
    >
      <rect x="0.5" y="0.5" width="419" height="279" rx="11" fill="#fff" stroke="#e5e5e5" />
      {/* window dots */}
      <circle cx="16" cy="16" r="4" fill="none" stroke="#d4d4d4" />
      <circle cx="30" cy="16" r="4" fill="none" stroke="#d4d4d4" />
      <circle cx="44" cy="16" r="4" fill="none" stroke="#d4d4d4" />
      <line x1="0" y1="32" x2="420" y2="32" stroke="#e5e5e5" />
      {/* sidebar */}
      <line x1="80" y1="32" x2="80" y2="280" stroke="#e5e5e5" />
      <rect x="14" y="48" width="50" height="6" rx="2" fill="#e5e5e5" />
      <rect x="14" y="64" width="40" height="4" rx="2" fill="#f4f4f5" />
      <rect x="14" y="92" width="56" height="20" rx="4" fill="#0a0a0a" />
      <rect x="14" y="120" width="56" height="6" rx="2" fill="#e5e5e5" />
      <rect x="14" y="134" width="46" height="6" rx="2" fill="#e5e5e5" />
      <rect x="14" y="148" width="52" height="6" rx="2" fill="#e5e5e5" />
      {/* main content */}
      <rect x="100" y="48" width="60" height="6" rx="2" fill="#a3a3a3" />
      <rect x="100" y="62" width="180" height="10" rx="2" fill="#0a0a0a" />
      {/* card grid */}
      <rect x="100" y="92" width="140" height="80" rx="6" fill="none" stroke="#e5e5e5" />
      <rect x="112" y="106" width="40" height="4" rx="2" fill="#a3a3a3" />
      <rect x="112" y="118" width="100" height="6" rx="2" fill="#0a0a0a" />
      <rect x="112" y="130" width="116" height="3" rx="1" fill="#e5e5e5" />
      <rect x="112" y="138" width="96" height="3" rx="1" fill="#e5e5e5" />
      <line x1="112" y1="152" x2="228" y2="152" stroke="#f4f4f5" />
      <rect x="112" y="158" width="20" height="3" rx="1" fill="#a3a3a3" />

      <rect x="252" y="92" width="140" height="80" rx="6" fill="none" stroke="#e5e5e5" />
      <rect x="264" y="106" width="40" height="4" rx="2" fill="#a3a3a3" />
      <rect x="264" y="118" width="100" height="6" rx="2" fill="#0a0a0a" />
      <rect x="264" y="130" width="116" height="3" rx="1" fill="#e5e5e5" />
      <rect x="264" y="138" width="80" height="3" rx="1" fill="#e5e5e5" />

      {/* code panel */}
      <rect x="100" y="186" width="292" height="78" rx="6" fill="#fafafa" stroke="#e5e5e5" />
      <rect x="112" y="200" width="50" height="4" rx="1" fill="#a3a3a3" />
      <rect x="112" y="214" width="180" height="4" rx="1" fill="#525252" />
      <rect x="112" y="226" width="120" height="4" rx="1" fill="#a3a3a3" />
      <rect x="112" y="238" width="220" height="4" rx="1" fill="#525252" />
      <rect x="112" y="250" width="80" height="4" rx="1" fill="#a3a3a3" />
    </svg>
  );
}

function ContinueWidget({ nextLesson, completedCount, totalLessons }) {
  const pct = Math.round((completedCount / totalLessons) * 100);
  return (
    <div className="continue-card">
      <div className="continue-head">
        <div className="continue-label">
          <Sparkles size={13} strokeWidth={1.5} />
          {completedCount === 0 ? "Boshlash" : "Davom etish"}
        </div>
        <div className="continue-pct">{pct}%</div>
      </div>
      <h3>{nextLesson.title}</h3>
      <p>{nextLesson.summary}</p>
      <div className="progress-bar-wrap" style={{ marginTop: 14 }}>
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="continue-meta">
        <span>{completedCount} / {totalLessons} modul yakunlangan</span>
        <Link to={`/darslar/${nextLesson.id}`} className="continue-go">
          Ochish <ChevronRight size={14} strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}

export default function Home() {
  const totalQuestions = tests.reduce((acc, t) => acc + t.questions.length, 0);
  const { completedLessons, completedProblems, points } = useProgress();
  const nextLesson =
    lessons.find((l) => !completedLessons.includes(l.id)) || lessons[lessons.length - 1];

  return (
    <div className="page">
      <section className="hero hero-platform">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="dot" /> Bitiruv malakaviy ishi · PBL metodikasi
          </div>
          <h1>
            Web-dasturlashni muammolar orqali o'rganish metodikasi
          </h1>
          <p>
            WebMuammo — bitiruv malakaviy ishi doirasida ishlab chiqilgan o'qitish
            metodikasining amaliy mujassami. Platforma muammoli ta'lim
            (Problem-Based Learning) tamoyillariga asoslangan va talabani nazariy
            bilimlarni passiv qabul qilishdan emas, balki real muammolarni hal
            qilish jarayonida web-dasturlashni o'rganishga yo'naltiradi.
          </p>
          <div className="hero-actions">
            <Link to="/darslar" className="btn btn-primary">
              <Play size={14} strokeWidth={1.5} />
              Darslarni boshlash
            </Link>
            <Link to="/metodika" className="btn btn-secondary">
              Metodika konsepsiyasi
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <HeroMock />
        </div>
      </section>

      <section className="dashboard-row">
        <ContinueWidget
          nextLesson={nextLesson}
          completedCount={completedLessons.length}
          totalLessons={lessons.length}
        />
        <div className="mini-stats">
          <div className="mini-stat">
            <div className="mini-stat-num">{points}</div>
            <div className="mini-stat-label">Jami ball</div>
          </div>
          <div className="mini-stat">
            <div className="mini-stat-num">{completedLessons.length}</div>
            <div className="mini-stat-label">Modul yakunlangan</div>
          </div>
          <div className="mini-stat">
            <div className="mini-stat-num">{completedProblems.length}</div>
            <div className="mini-stat-label">Vaziyat yechilgan</div>
          </div>
          <div className="mini-stat">
            <div className="mini-stat-num">{totalQuestions}</div>
            <div className="mini-stat-label">Test savoli</div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-head row-between">
          <div>
            <h2 className="section-title">Tavsiya etilgan modullar</h2>
            <p className="section-sub">Boshlash uchun eng mosi — birinchi uchta modul.</p>
          </div>
          <Link to="/darslar" className="link-arrow">
            Barcha modullar <ArrowRight size={13} strokeWidth={1.5} />
          </Link>
        </div>
        <div className="grid grid-2">
          {lessons.slice(0, 3).map((l) => {
            const done = completedLessons.includes(l.id);
            return (
              <Link key={l.id} to={`/darslar/${l.id}`} className="rec-card">
                <div className="rec-num">{l.number}</div>
                <div className="rec-body">
                  <div className="rec-meta">
                    <span>{l.duration}</span>
                    <span className="dot-sep">·</span>
                    <span>{l.level}</span>
                    {done && (
                      <>
                        <span className="dot-sep">·</span>
                        <span className="rec-done">Yakunlangan</span>
                      </>
                    )}
                  </div>
                  <h3>{l.title}</h3>
                  <p>{l.summary}</p>
                </div>
                <ChevronRight size={16} strokeWidth={1.5} className="rec-arrow" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2 className="section-title">Metodikaning beshta bosqichi</h2>
          <p className="section-sub">
            Har bir modul ushbu didaktik tsikl bo'yicha qurilgan. Bu — bitiruv
            ishida taklif etilgan o'qitish modelining yadrosi.
          </p>
        </div>
        <div className="cycle">
          {PBL_STAGES.map(({ icon: Icon, n, title, text }, i) => (
            <div className="cycle-step" key={n}>
              <div className="cycle-num">{n}</div>
              <div className="cycle-icon"><Icon {...STAGE_ICON} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              {i < PBL_STAGES.length - 1 && (
                <div className="cycle-arrow" aria-hidden>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2 className="section-title">An'anaviy va muammoli yondashuv</h2>
          <p className="section-sub">
            Bitiruv ishida taklif etilayotgan metodikaning klassik o'qitishdan
            farqlari va ustunliklari.
          </p>
        </div>
        <div className="compare-table">
          <div className="compare-row compare-head">
            <div>Mezon</div>
            <div>An'anaviy ta'lim</div>
            <div>Muammoli ta'lim (PBL)</div>
          </div>
          {COMPARE.map((c) => (
            <div className="compare-row" key={c.aspect}>
              <div className="compare-aspect">{c.aspect}</div>
              <div className="compare-cell muted">{c.traditional}</div>
              <div className="compare-cell strong">{c.pbl}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2 className="section-title">Platformaning didaktik imkoniyatlari</h2>
          <p className="section-sub">
            Har bir imkoniyat aniq pedagogik vazifani bajaradi va PBL
            tamoyillariga xizmat qiladi.
          </p>
        </div>
        <div className="grid grid-2">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div className="feature" key={title}>
              <div className="feature-icon">
                <Icon {...ICON} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Metodikani amaliyotda ko'ring</h2>
        <p>
          Birinchi modul — HTML asoslari — muammoli vaziyatdan boshlanadi.
          Talaba 45 daqiqa ichida nazariya, amaliyot va reflektsiya bosqichlarini
          o'tadi.
        </p>
        <div className="hero-actions" style={{ marginTop: 16 }}>
          <Link to="/darslar/html-asoslari" className="btn btn-primary">
            Birinchi modulni ochish
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
          <Link to="/metodika" className="btn btn-secondary">
            Metodika asoslari
          </Link>
        </div>
      </section>
    </div>
  );
}
