import { Link } from 'react-router-dom';

const FEATURE_TO_PRINCIPLE = [
  {
    feature: "Muammoli vaziyat har modulning boshida",
    principle: "Authentic context — kontekstualizatsiya",
    rationale:
      "Talaba bilim olishdan oldin uning amaliy zarurligini ko'radi. Bu motivatsiyani oshiradi va o'rganishni mazmunli qiladi."
  },
  {
    feature: "Tahlil bosqichi (savollar va yetishmayotgan bilim)",
    principle: "Self-directed learning — mustaqil o'rganish",
    rationale:
      "Talaba o'ziga aniq savol qo'yadi: 'Buni hal qilish uchun nimani bilishim kerak?'. Bu metakognitsiya ko'nikmasini rivojlantiradi."
  },
  {
    feature: "Minimal nazariya (just-in-time)",
    principle: "Knowledge in context",
    rationale:
      "Nazariya muammoga bog'liq holatda beriladi, ortiqcha ma'lumot bilan ortiqcha yuklamaydi va kontekstda esda yaxshi qoladi."
  },
  {
    feature: "Jonli kod muharriri",
    principle: "Learning by doing",
    rationale:
      "Talaba darhol amaliyotga o'tib, nazariy bilimni harakatga aylantiradi. Xato qilish va to'g'rilash — o'rganishning muhim qismi."
  },
  {
    feature: "Reflektsiya savollari va testlar",
    principle: "Reflective practice",
    rationale:
      "Yechimdan keyin talaba o'z jarayonini tahlil qiladi va bilimini mustahkamlaydi. Bu Schön'ning 'reflection-on-action' nazariyasiga mos keladi."
  },
  {
    feature: "Statistika va progress kuzatuvi",
    principle: "Formative assessment",
    rationale:
      "Talaba o'z holatini ko'radi va kuchli/zaif tomonlarini tushunadi. Bu shakllantiruvchi baholash tamoyiliga mos keladi."
  },
  {
    feature: "Backendsiz, mustaqil ishlash",
    principle: "Accessibility & autonomy",
    rationale:
      "Internet va server cheklovi yo'q — talaba istalgan vaqt va joyda ishlay oladi. Bu mustaqil o'rganish uchun zarur shart."
  }
];

const COMPARE_DEEP = [
  {
    aspect: "Bilim manbai",
    traditional: "O'qituvchi nazariyani bayon etadi",
    pbl: "Talaba muammo orqali bilimga ehtiyoj sezadi"
  },
  {
    aspect: "Bilim tartibi",
    traditional: "Mavhum → konkret",
    pbl: "Konkret muammo → kerakli mavhumlik"
  },
  {
    aspect: "Motivatsiya",
    traditional: "Tashqi (baho, imtihon)",
    pbl: "Ichki (muammoga qiziqish, hal qilish istagi)"
  },
  {
    aspect: "Xato bilan munosabat",
    traditional: "Xato — kamchilik",
    pbl: "Xato — o'rganish manbai"
  },
  {
    aspect: "Bilimni tatbiq etish",
    traditional: "Imtihondan keyin",
    pbl: "O'qish jarayonining o'zida"
  },
  {
    aspect: "Bilimni esda saqlash",
    traditional: "Past — qayta ishlatilmasa unutiladi",
    pbl: "Yuqori — kontekst va hodisa bilan bog'liq"
  },
  {
    aspect: "Ko'nikmalar",
    traditional: "Asosan reproduktiv",
    pbl: "Tahlil, sintez, baholash"
  }
];

export default function About() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Metodika konsepsiyasi</h1>
        <p>
          Bitiruv malakaviy ishi doirasida ishlab chiqilgan o'qitish metodikasining
          ilmiy asosi, didaktik tuzilmasi va platformada amalga oshirilgan
          mexanizmlari.
        </p>
      </header>

      <article className="detail">
        <section className="about-block">
          <h2>1. Bitiruv ishining maqsadi</h2>
          <p>
            <strong>Mavzu:</strong> Web-dasturlash fanini o'qitishda muammoli
            yondashuvga asoslangan o'qitish metodikasini ishlab chiqish.
          </p>
          <p>
            <strong>Maqsad:</strong> talabalarning web-dasturlash sohasidagi
            kompetensiyasini muammoli ta'lim (Problem-Based Learning, PBL)
            metodikasi orqali oshirish, ularni nazariy bilim iste'molchisidan
            mustaqil yechim ishlab chiquvchi mutaxassislarga aylantirish.
          </p>
          <p>
            <strong>Vazifalar:</strong>
          </p>
          <ul>
            <li>PBL metodikasining didaktik asoslarini tahlil qilish</li>
            <li>Web-dasturlash xususiyatlariga moslashtirilgan o'qitish modelini ishlab chiqish</li>
            <li>Modelni amaliyotga tatbiq etadigan platforma yaratish</li>
            <li>Modulli kontent (modullar, muammoli vaziyatlar, testlar) ishlab chiqish</li>
            <li>Talabaning mustaqil ishlashi uchun interaktiv vositalarni integratsiyalash</li>
          </ul>
        </section>

        <section className="about-block">
          <h2>2. PBL — nazariy asoslar</h2>
          <p>
            <strong>Muammoli ta'lim (Problem-Based Learning, PBL)</strong> — bu
            o'qitishning zamonaviy metodologiyasi bo'lib, unda talabalar
            nazariyani avval o'rganib keyin amaliyotda qo'llashdan ko'ra,
            avval haqiqiy muammoga duch keladilar va uni yechish jarayonida
            zarur bilim va ko'nikmalarga ega bo'ladilar.
          </p>
          <p>
            Bu metodika 1969-yilda Kanadaning <strong>McMaster universitetida</strong>{' '}
            tibbiyot ta'limi uchun H. Barrows tomonidan ishlab chiqilgan va
            keyinchalik muhandislik, informatika, iqtisodiyot, huquq sohalariga
            keng tatbiq etilgan. PBL konstruktivizm pedagogikasiga (J. Piaget,
            L. Vigotskiy, J. Dewey, J. Bruner) asoslanadi va talaba bilimni
            o'zi qurishi tamoyilini ilgari suradi.
          </p>
          <div className="callout">
            <div className="callout-title">Asosiy g'oya</div>
            <p>
              "Bilim — bu uzatiladigan tovar emas, balki talaba tomonidan
              kontekstda yaratiladigan natija." (Savery, 2006)
            </p>
          </div>
        </section>

        <section className="about-block">
          <h2>3. PBL ning beshta bosqichi</h2>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <div className="step-body">
                <strong>Muammoni taqdim etish</strong>
                <p>Talabaga real, kontekstual muammo beriladi — abstrakt nazariy savol emas.</p>
              </div>
            </li>
            <li>
              <span className="step-num">2</span>
              <div className="step-body">
                <strong>Tahlil va savollar</strong>
                <p>Talaba muammoning mohiyatini tushunadi, "men nimani bilmayapman?" degan savolga javob izlaydi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">3</span>
              <div className="step-body">
                <strong>Bilimlarni izlash</strong>
                <p>Yechim uchun zarur ma'lumotlarni mustaqil yoki yo'lboshchi yordamida o'rganadi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">4</span>
              <div className="step-body">
                <strong>Yechim ishlab chiqish</strong>
                <p>Olingan bilimni amaliyotda qo'llaydi, taklif qilingan g'oyalarni sinab ko'radi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">5</span>
              <div className="step-body">
                <strong>Reflektsiya</strong>
                <p>Jarayonni tahlil qiladi, "nima yaxshi ketdi, qayerda qiynaldim, keyingi safar qanday qilaman?" savollariga javob beradi.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="about-block">
          <h2>4. An'anaviy va muammoli yondashuv qiyosi</h2>
          <p>
            Quyidagi jadvalda ikki yondashuv yetti mezon bo'yicha taqqoslangan.
            Bu qiyos bitiruv ishining metodologik asoslanishi uchun zaruriy
            empirik baza bo'lib xizmat qiladi.
          </p>
          <div className="compare-table" style={{ marginTop: 16 }}>
            <div className="compare-row compare-head">
              <div>Mezon</div>
              <div>An'anaviy</div>
              <div>Muammoli (PBL)</div>
            </div>
            {COMPARE_DEEP.map((c) => (
              <div className="compare-row" key={c.aspect}>
                <div className="compare-aspect">{c.aspect}</div>
                <div className="compare-cell muted">{c.traditional}</div>
                <div className="compare-cell strong">{c.pbl}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-block">
          <h2>5. Web-dasturlashda PBL ning xususiyatlari</h2>
          <p>
            Web-dasturlash fani PBL metodikasini qo'llash uchun ayniqsa qulay
            soha hisoblanadi. Sabablari:
          </p>
          <ul>
            <li>
              <strong>Tezkor qaytarma aloqa.</strong> Talaba kodni yozadi va
              natijasini brauzerda darhol ko'radi — bu PBL siklini sekundlar
              ichida bajarish imkonini beradi.
            </li>
            <li>
              <strong>Real muammolar bisyor.</strong> Web-dasturlashda har bir
              talaba duch keladigan amaliy muammolar (responsive dizayn,
              validatsiya, performance) — tabiiy holatda PBL uchun materialdir.
            </li>
            <li>
              <strong>Past kirish to'sig'i.</strong> Brauzer va matn muharriri —
              barcha talabada bor. Maxsus dasturiy ta'minot kerak emas.
            </li>
            <li>
              <strong>Vizual natija.</strong> Talaba o'z mehnatining ko'rinarli
              natijasini ko'radi, bu ichki motivatsiyani oshiradi.
            </li>
            <li>
              <strong>Iterativ tabiat.</strong> Web-dasturlashda kod doimo
              takomillashtiriladi — bu reflektsiya bosqichini tabiiy qiladi.
            </li>
          </ul>
        </section>

        <section className="about-block">
          <h2>6. Platforma — metodikaning amaliy mujassami</h2>
          <p>
            Quyidagi jadvalda WebMuammo platformasining har bir didaktik
            elementi qaysi PBL tamoyiliga asoslanganligi va uning
            pedagogik asoslanishi ko'rsatilgan. Bu xarita platformaning
            tasodifiy emas, balki metodologik asosli ekanligini tasdiqlaydi.
          </p>
          <div className="map-list" style={{ marginTop: 16 }}>
            {FEATURE_TO_PRINCIPLE.map((m, i) => (
              <div className="map-row" key={i}>
                <div className="map-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="map-body">
                  <div className="map-feature">{m.feature}</div>
                  <div className="map-principle">{m.principle}</div>
                  <div className="map-rationale">{m.rationale}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-block">
          <h2>7. Modullar tarkibi</h2>
          <p>
            Platformada oltita modul ishlab chiqilgan, ularning har biri PBL
            siklini to'liq amalga oshiradi:
          </p>
          <ol>
            <li>HTML asoslari va semantik teglar</li>
            <li>CSS — stillar, Flexbox va Grid</li>
            <li>JavaScript asoslari</li>
            <li>DOM bilan ishlash va hodisalar</li>
            <li>Formalar va validatsiya</li>
            <li>Responsive dizayn</li>
          </ol>
          <p style={{ marginTop: 12 }}>
            Bundan tashqari 12 ta mustaqil muammoli vaziyat (Problems sahifasi)
            va 6 ta tematik test ishlab chiqilgan.
          </p>
        </section>

        <section className="about-block">
          <h2>8. Kutilayotgan natijalar</h2>
          <p>
            Taklif etilgan metodika orqali talabada quyidagi
            kompetensiyalar shakllanadi:
          </p>
          <ul>
            <li>Web-dasturlash bo'yicha amaliy bilim va ko'nikmalar</li>
            <li>Mustaqil muammoni tahlil qilish va yechim topish ko'nikmasi</li>
            <li>Tanqidiy va tizimli fikrlash</li>
            <li>O'z-o'zini boshqaruv va metakognitsiya</li>
            <li>Real loyihalarda ishlash uchun tayyorlik</li>
            <li>O'rganishni davomli jarayon sifatida qabul qilish</li>
          </ul>
        </section>

        <section className="about-block">
          <h2>9. Platformani sinash</h2>
          <p>
            Metodikani amaliyotda ko'rish uchun:
          </p>
          <ul>
            <li>
              <Link to="/darslar/html-asoslari" style={{ borderBottom: '1px solid var(--fg)' }}>
                Birinchi modul — HTML asoslari
              </Link>{' '}
              — to'liq PBL siklini namoyish etadi
            </li>
            <li>
              <Link to="/muammolar" style={{ borderBottom: '1px solid var(--fg)' }}>
                Muammoli vaziyatlar
              </Link>{' '}
              — modullar tashqarisidagi mustaqil masalalar
            </li>
            <li>
              <Link to="/muharrir" style={{ borderBottom: '1px solid var(--fg)' }}>
                Kod muharriri
              </Link>{' '}
              — amaliyot bosqichini bevosita amalga oshirish vositasi
            </li>
          </ul>
        </section>

        <section className="about-block">
          <h2>10. Foydalanilgan adabiyotlar</h2>
          <ol className="refs">
            <li>
              Barrows H. S. Problem-Based Learning Applied to Medical Education. — Springfield: Southern Illinois University Press, 2000. — 142 p.
            </li>
            <li>
              Savery J. R. Overview of Problem-Based Learning: Definitions and Distinctions // Interdisciplinary Journal of Problem-Based Learning. — 2006. — Vol. 1, No. 1. — pp. 9—20.
            </li>
            <li>
              Hmelo-Silver C. E. Problem-Based Learning: What and How Do Students Learn? // Educational Psychology Review. — 2004. — Vol. 16, No. 3. — pp. 235—266.
            </li>
            <li>
              Schmidt H. G. Foundations of Problem-Based Learning: Some Explanatory Notes // Medical Education. — 1993. — Vol. 27. — pp. 422—432.
            </li>
            <li>
              Schön D. A. The Reflective Practitioner: How Professionals Think in Action. — New York: Basic Books, 1983.
            </li>
            <li>
              Vygotsky L. S. Mind in Society: The Development of Higher Psychological Processes. — Harvard University Press, 1978.
            </li>
            <li>
              Aripov M. M., Begimqulov U. Sh. Internet va elektron pochta asoslari. — Toshkent: O'zbekiston, 2003. — 225 b.
            </li>
            <li>
              Tursunov S., Abdullayeva D. Web-texnologiyalar: o'quv qo'llanma. — Toshkent: TATU, 2019. — 184 b.
            </li>
            <li>
              Mavlonov M., Mahkamov B. Zamonaviy ta'lim texnologiyalari. — Toshkent: Fan va texnologiya, 2016. — 312 b.
            </li>
            <li>
              Yo'ldoshev J. G'. Pedagogik texnologiyalar. — Toshkent: O'qituvchi, 2018. — 256 b.
            </li>
          </ol>
        </section>
      </article>
    </div>
  );
}
