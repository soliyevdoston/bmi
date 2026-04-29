import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Target,
  Code,
  LineChart,
  Brain,
  WifiOff,
  Languages
} from 'lucide-react';
import { lessons } from '../data/lessons.js';
import { problems } from '../data/problems.js';
import { tests } from '../data/tests.js';

const ICON = { size: 18, strokeWidth: 1.5 };

const FEATURES = [
  {
    icon: Target,
    title: "Muammoga yo'naltirilgan",
    text: "Har bir mavzu real loyihadagi muammodan boshlanadi va talaba uni hal qilish jarayonida bilim oladi."
  },
  {
    icon: Code,
    title: "Jonli kod muharriri",
    text: "HTML, CSS va JavaScript kodini brauzerda yozib, natijasini darhol ko'rishingiz mumkin."
  },
  {
    icon: LineChart,
    title: "Progressni kuzatish",
    text: "Sizning yutuqlaringiz, bajargan vazifalaringiz va testlaringiz tarixi saqlanib boriladi."
  },
  {
    icon: Brain,
    title: "Tanqidiy fikrlash",
    text: "Tayyor javob emas, muammoni tahlil qilish va yechim topish ko'nikmasi rivojlanadi."
  },
  {
    icon: WifiOff,
    title: "Backendsiz ishlaydi",
    text: "Internet ulanishisiz ham ishlaydi. Barcha ma'lumotlar brauzeringizda saqlanadi."
  },
  {
    icon: Languages,
    title: "O'zbek tilida",
    text: "Barcha mavzular, muammolar va testlar o'zbek tilida tayyorlangan."
  }
];

export default function Home() {
  const totalQuestions = tests.reduce((acc, t) => acc + t.questions.length, 0);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-badge">Problem-Based Learning metodikasi</div>
        <h1>
          Web-dasturlashni muammolar orqali o'rganing
        </h1>
        <p>
          WebMuammo — muammoli ta'lim metodikasiga asoslangan interaktiv platforma.
          Siz nazariy bilimlarni passiv o'rganmaysiz, balki haqiqiy muammolarni
          yechish jarayonida HTML, CSS va JavaScript bilan tanishasiz.
        </p>
        <div className="hero-actions">
          <Link to="/darslar" className="btn btn-primary">
            Darslarni boshlash
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
          <Link to="/metodika" className="btn btn-secondary">
            Metodika haqida
          </Link>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <div className="stat-num">{lessons.length}</div>
          <div className="stat-label">Modul</div>
        </div>
        <div className="stat">
          <div className="stat-num">{problems.length}</div>
          <div className="stat-label">Muammoli vaziyat</div>
        </div>
        <div className="stat">
          <div className="stat-num">{totalQuestions}</div>
          <div className="stat-label">Test savoli</div>
        </div>
        <div className="stat">
          <div className="stat-num">100%</div>
          <div className="stat-label">Amaliy</div>
        </div>
      </section>

      <section>
        <h2 className="section-title">Platforma imkoniyatlari</h2>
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
    </div>
  );
}
