export const lessons = [
  {
    id: 'html-asoslari',
    number: '01',
    title: 'HTML asoslari va semantik teglar',
    summary:
      "Web sahifaning skeleti — HTML hujjat tuzilmasi va semantik teglar bilan tanishish.",
    duration: '45 min',
    level: 'Boshlovchi',
    problem: {
      title: "Maktab veb-sahifasini tayyorlang",
      context:
        "Sizdan maktab haqida oddiy axborot sahifasi yaratish so'raldi. Sahifada sarlavha, " +
        "rasm, matn, ro'yxat va kontaktlar bo'lishi kerak. Lekin <div> teglariga to'la kod " +
        "qidiruv tizimlari va ekran o'qish dasturlari uchun tushunarsiz. Qanday qilib sahifani " +
        "to'g'ri tuzasiz?"
    },
    analysis: [
      "Brauzer faqat ko'rinishni emas, hujjat strukturasini ham o'qiydi",
      "Qidiruv tizimlari (Google) semantik teglardan foydalanib mazmunni tushunadi",
      "Ekran o'quvchilar (screen reader) imkoniyati cheklangan foydalanuvchilar uchun zarur",
      "Semantik teglar — bu mazmunni anglatuvchi teglar (header, nav, main, article, footer)"
    ],
    theory: [
      {
        h: "HTML hujjat tuzilmasi",
        body:
          "Har bir HTML hujjat <!DOCTYPE html> e'loni bilan boshlanadi va <html>, <head>, " +
          "<body> elementlaridan iborat. <head>da sahifa haqida metama'lumot, <body>da esa " +
          "ko'rinadigan kontent joylashadi."
      },
      {
        h: "Semantik teglar",
        body:
          "<header> — sahifa yoki bo'lim sarlavhasi. <nav> — navigatsiya menyusi. " +
          "<main> — asosiy kontent. <article> — mustaqil maqola. <section> — mavzu bo'limi. " +
          "<aside> — yon panel. <footer> — pastki qism."
      },
      {
        h: "Matn teglari",
        body:
          "<h1>—<h6> — sarlavhalar (faqat bitta <h1> bo'lsin), <p> — paragraf, " +
          "<strong> — muhim matn, <em> — ahamiyatli matn, <ul>/<ol>/<li> — ro'yxatlar, " +
          "<a href> — havola, <img src alt> — rasm."
      }
    ],
    example: {
      html: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>1-maktab</title>
</head>
<body>
  <header>
    <h1>1-umumta'lim maktabi</h1>
    <nav>
      <a href="#about">Maktab haqida</a>
      <a href="#contact">Aloqa</a>
    </nav>
  </header>

  <main>
    <article id="about">
      <h2>Maktab haqida</h2>
      <p>Bizning maktab 1965-yilda ochilgan...</p>
    </article>
  </main>

  <footer id="contact">
    <p>Toshkent shahar, Mirzo Ulug'bek tumani</p>
  </footer>
</body>
</html>`
    },
    task: {
      title: "Vazifa: Shaxsiy tanishuv sahifasi",
      requirements: [
        "Sahifaning to'g'ri DOCTYPE va lang atributiga ega bo'lishi",
        "Header, main, footer semantik teglaridan foydalanish",
        "Kamida bitta <h1> va ikkita <h2> sarlavha",
        "Qiziqishlar ro'yxati (<ul> yoki <ol>)",
        "Bitta tashqi havola va bitta lokal navigatsiya"
      ]
    },
    reflection: [
      "Nima uchun <div> emas, <header> ishlatdik?",
      "<h1> tegini sahifada bir necha marta ishlatish mumkinmi?",
      "<a> va <button> orasidagi farq nimada?"
    ]
  },
  {
    id: 'css-stillar',
    number: '02',
    title: "CSS — stillar, Flexbox va Grid",
    summary:
      "Sahifani jonlantirish: ranglar, shriftlar, joylashuv. Flexbox va Grid bilan zamonaviy layoutlar.",
    duration: '60 min',
    level: 'Boshlovchi',
    problem: {
      title: "Kartochkalar ro'yxati gorizontal joylashmaydi",
      context:
        "Talaba HTML'da 6 ta mahsulot kartochkasini tayyorladi, lekin ular vertikal " +
        "ustun bo'lib chiqyapti. Maqsad — ekran kengligiga moslab, 2-3-4 ustun bo'yicha " +
        "joylashtirish. Qanday yondashuv kerak: float, flexbox yoki grid?"
    },
    analysis: [
      "Float — eski usul, hozir layout uchun tavsiya etilmaydi",
      "Flexbox — bir o'lchovli layout (gorizontal yoki vertikal)",
      "Grid — ikki o'lchovli layout (qator va ustun birgalikda)",
      "Mahsulot setkasi uchun Grid yoki Flexbox + flex-wrap mos keladi"
    ],
    theory: [
      {
        h: "CSS qo'llash usullari",
        body:
          "Inline (style atributi), internal (<style> teg ichida), external (alohida .css fayl). " +
          "Tavsiya etilgani — external, chunki kod va dizaynni ajratish toza arxitektura beradi."
      },
      {
        h: "Selektorlar",
        body:
          "Element selektor (h1), klass (.card), ID (#header), avlod (.parent .child), " +
          "to'g'ridan-to'g'ri farzand (.parent > .child), psevdoklasslar (:hover, :focus)."
      },
      {
        h: "Box model",
        body:
          "Har bir element to'rt qatlamdan iborat: content → padding → border → margin. " +
          "box-sizing: border-box; — width va height ichida padding va border ham hisoblanadi."
      },
      {
        h: "Flexbox asoslari",
        body:
          "display: flex; — konteyner. justify-content (gorizontal), align-items (vertikal), " +
          "gap (oraliq), flex-wrap (yangi qatorga o'tkazish), flex-direction (yo'nalish)."
      },
      {
        h: "Grid asoslari",
        body:
          "display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); — " +
          "ekranga qarab avtomatik moslashadigan ustunlar. gap — yacheykalar oralig'i."
      }
    ],
    example: {
      html: `<div class="cards">
  <div class="card">Kartochka 1</div>
  <div class="card">Kartochka 2</div>
  <div class="card">Kartochka 3</div>
  <div class="card">Kartochka 4</div>
</div>`,
      css: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.card {
  padding: 24px;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
}`
    },
    task: {
      title: "Vazifa: Profil kartochkasi",
      requirements: [
        "Kartochka ichida avatar (rasm), ism va lavozim joylashsin",
        "Avatar yumaloq shaklda (border-radius: 50%)",
        "Hover paytida kartochka ozgina ko'tarilsin (transform: translateY)",
        "Bir nechta kartochkani Grid yoki Flexbox bilan joylashtiring"
      ]
    },
    reflection: [
      "Flexbox va Grid orasidagi tanlovni qachon qilasiz?",
      "Margin va padding o'rtasidagi farq nimada?",
      "Nega box-sizing: border-box; standart hisoblanadi?"
    ]
  },
  {
    id: 'js-asoslari',
    number: '03',
    title: "JavaScript asoslari",
    summary:
      "O'zgaruvchilar, funksiyalar, shartlar, sikllar — sahifani interaktiv qiladigan til.",
    duration: '75 min',
    level: 'Boshlovchi',
    problem: {
      title: "Tug'ilgan yiliga qarab yoshni hisoblash",
      context:
        "Foydalanuvchi sahifaga tug'ilgan yilini kiritadi va tugmani bosadi. Sahifada " +
        "uning hozirgi yoshi chiqishi kerak. Qanday qilib JavaScript yordamida bu " +
        "logikani amalga oshirasiz?"
    },
    analysis: [
      "Foydalanuvchidan ma'lumot olish kerak (input qiymati)",
      "Joriy yilni bilish kerak (Date obyekti)",
      "Hisob-kitob qilish kerak (ayirish)",
      "Natijani sahifada ko'rsatish kerak (textContent)"
    ],
    theory: [
      {
        h: "O'zgaruvchilar",
        body:
          "let — qiymati o'zgarishi mumkin. const — o'zgarmas qiymat. var — eski usul, " +
          "ishlatish tavsiya etilmaydi. Ism mazmunni aks ettirsin: userAge, isReady, items."
      },
      {
        h: "Ma'lumot turlari",
        body:
          "string ('matn'), number (42, 3.14), boolean (true/false), null, undefined, " +
          "object ({key: value}), array ([1, 2, 3])."
      },
      {
        h: "Funksiyalar",
        body:
          "function calculate(a, b) { return a + b; } — klassik shakl. " +
          "Arrow funksiya: const calculate = (a, b) => a + b; — qisqa shakl. " +
          "Funksiya kodni qayta ishlatish va mantiqni guruhlash uchun."
      },
      {
        h: "Shart va sikl",
        body:
          "if/else — shart. switch — bir nechta variant. for — ma'lum sikl. " +
          "while — shart bajarilguncha. for...of — massiv elementlari bo'yicha aylanish."
      },
      {
        h: "Massiv metodlari",
        body:
          ".map(fn) — har bir elementni o'zgartirish. .filter(fn) — shartga mos elementlar. " +
          ".reduce(fn, init) — yig'indi. .forEach(fn) — har bir element ustida amal."
      }
    ],
    example: {
      html: `<input type="number" id="year" placeholder="Tug'ilgan yil" />
<button id="calc">Hisoblash</button>
<p id="result"></p>`,
      js: `const button = document.getElementById('calc');
const yearInput = document.getElementById('year');
const result = document.getElementById('result');

button.addEventListener('click', () => {
  const birthYear = Number(yearInput.value);
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  if (!birthYear || age < 0 || age > 150) {
    result.textContent = "Iltimos, to'g'ri yil kiriting";
    return;
  }

  result.textContent = "Sizning yoshingiz: " + age;
});`
    },
    task: {
      title: "Vazifa: BMI (tana massa indeksi) hisoblagich",
      requirements: [
        "Bo'y va vazn uchun ikkita input maydoni",
        "BMI = vazn / (bo'y × bo'y), bo'y metrda",
        "Natijaga qarab toifa ko'rsatilsin: kam, normal, ortiqcha",
        "Noto'g'ri qiymat kiritilsa xato xabari chiqsin"
      ]
    },
    reflection: [
      "let va const o'rtasidagi farq qachon muhim?",
      "Funksiya nega kerak? Bir marta ishlatiladigan kod uchun ham yozish kerakmi?",
      "Qanday hollarda massiv .map(), .filter(), .reduce() metodlari ishlatiladi?"
    ]
  },
  {
    id: 'dom-events',
    number: '04',
    title: "DOM bilan ishlash va hodisalar",
    summary:
      "Sahifa elementlarini topish, o'zgartirish va foydalanuvchi harakatlariga javob qaytarish.",
    duration: '60 min',
    level: "O'rta",
    problem: {
      title: "Bosilganda rang o'zgaradigan tugma",
      context:
        "Foydalanuvchi tugmani bossa, fon rangi tasodifiy o'zgarishi kerak. Lekin " +
        "barcha tugmalarni qo'lda yozib chiqib, ularning hodisalarini bog'lash juda " +
        "ko'p kod talab qiladi. JavaScript orqali buni qanday qilib yagona usul " +
        "bilan amalga oshiramiz?"
    },
    analysis: [
      "DOM (Document Object Model) — sahifa element daraxti",
      "JavaScript orqali har qanday elementni topish va o'zgartirish mumkin",
      "Hodisa (event) — foydalanuvchining harakati: bosish, hover, kirish",
      "addEventListener — hodisaga reaksiya bog'lash"
    ],
    theory: [
      {
        h: "Element topish",
        body:
          "document.getElementById('id'), document.querySelector('.class'), " +
          "document.querySelectorAll('selector') — barcha mosliklarni qaytaradi (NodeList)."
      },
      {
        h: "Element o'zgartirish",
        body:
          "el.textContent = '...' — matn. el.innerHTML = '...' — HTML kontent. " +
          "el.style.color = 'red' — inline stil. el.classList.add/remove/toggle('class') — " +
          "CSS klasslari bilan ishlash (tavsiya etilgan usul)."
      },
      {
        h: "Hodisalar",
        body:
          "click, input, change, submit, keydown, mouseenter, mouseleave, focus, blur. " +
          "Hodisa obyekti: e.target — qaysi element, e.preventDefault() — standart " +
          "harakatni to'xtatish (masalan, forma yuborilishini)."
      },
      {
        h: "Element yaratish",
        body:
          "const el = document.createElement('div'); el.textContent = '...'; " +
          "parent.appendChild(el); — element yaratib sahifaga qo'shish."
      }
    ],
    example: {
      html: `<button id="btn">Rangni o'zgartir</button>`,
      js: `const button = document.getElementById('btn');

button.addEventListener('click', () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  document.body.style.background = \`rgb(\${r}, \${g}, \${b})\`;
});`
    },
    task: {
      title: "Vazifa: Hisoblagich (counter)",
      requirements: [
        "Ekranga raqam (boshlang'ich 0) chiqaring",
        "Uch tugma bo'lsin: + (oshirish), − (kamaytirish), 0 (qayta tiklash)",
        "Manfiy raqam chiqmasin (0 dan past tushmasin)",
        "Joriy qiymat localStorage'ga saqlansin va sahifa qayta yuklanganda tiklanishin"
      ]
    },
    reflection: [
      "querySelector va getElementById qanday farqlanadi?",
      "innerHTML va textContent qaysi xavfsizroq?",
      "Hodisa uchun arrow va oddiy funksiya qachon farq qiladi (this konteksti)?"
    ]
  },
  {
    id: 'forms',
    number: '05',
    title: "Formalar va validatsiya",
    summary:
      "Foydalanuvchi ma'lumotlarini qabul qilish va to'g'riligini tekshirish.",
    duration: '50 min',
    level: "O'rta",
    problem: {
      title: "Ro'yxatdan o'tish formasi noto'g'ri ma'lumotni qabul qilyapti",
      context:
        "Talaba ro'yxatdan o'tish formasi tuzdi. Lekin foydalanuvchi 'mail.com' kabi " +
        "noto'g'ri email yoki bo'sh parol kiritsa ham forma yuborilyapti. Server " +
        "yo'qligida (frontend) ma'lumotni qanday tekshiramiz?"
    },
    analysis: [
      "Brauzer o'zining built-in validatsiyasiga ega (required, type=email, pattern)",
      "JavaScript bilan qo'shimcha tekshiruvlar qilish mumkin",
      "Validatsiya ham UX ham xavfsizlik masalasi",
      "Real ilovada server tomonida ham qayta tekshirish kerak"
    ],
    theory: [
      {
        h: "Form elementlari",
        body:
          "<input type='text|email|password|number|tel|date'>, <textarea>, <select>, " +
          "<input type='checkbox|radio'>, <button type='submit|reset|button'>."
      },
      {
        h: "HTML5 validatsiya",
        body:
          "required — majburiy. minlength/maxlength — uzunlik. min/max — son chegarasi. " +
          "pattern='regex' — naqsh. type='email' — email format. novalidate — o'chirish."
      },
      {
        h: "Submit hodisasini ushlash",
        body:
          "form.addEventListener('submit', (e) => { e.preventDefault(); ... }); — " +
          "preventDefault sahifani qayta yuklamaydi va o'zingiz ma'lumotni qayta ishlay olasiz."
      },
      {
        h: "FormData",
        body:
          "const data = new FormData(form); data.get('email'); — barcha maydon qiymatlarini " +
          "olish uchun qulay usul. Object.fromEntries(data.entries()) — oddiy obyektga aylantirish."
      }
    ],
    example: {
      html: `<form id="signup">
  <input name="email" type="email" placeholder="Email" required />
  <input name="password" type="password" placeholder="Parol" minlength="6" required />
  <button type="submit">Yuborish</button>
  <p id="msg"></p>
</form>`,
      js: `const form = document.getElementById('signup');
const msg = document.getElementById('msg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  if (!data.email.includes('@')) {
    msg.textContent = 'Email noto\\'g\\'ri';
    return;
  }
  if (data.password.length < 6) {
    msg.textContent = 'Parol kamida 6 ta belgidan iborat bo\\'lsin';
    return;
  }

  msg.textContent = "Muvaffaqiyatli ro'yxatdan o'tdingiz: " + data.email;
  form.reset();
});`
    },
    task: {
      title: "Vazifa: Talabalar ro'yxatga olish formasi",
      requirements: [
        "Maydonlar: ism, familiya, tug'ilgan yili, email, telefon",
        "Tug'ilgan yili 1950—2010 oralig'ida bo'lsin",
        "Telefon raqami +998 bilan boshlansin (pattern)",
        "Forma yuborilganda ro'yxatga qo'shilsin va ekranda ko'rinsin",
        "Ro'yxat localStorage'ga saqlansin"
      ]
    },
    reflection: [
      "Frontend validatsiya yetarlimi yoki server tomonida ham kerakmi?",
      "FormData va el.value bo'yicha qaysi qulayroq?",
      "Foydalanuvchiga xato xabarini qanday ko'rinishda chiqarish UX uchun yaxshi?"
    ]
  },
  {
    id: 'responsive',
    number: '06',
    title: "Responsive dizayn",
    summary:
      "Sahifani har xil ekran o'lchamlariga (telefon, planshet, kompyuter) moslashtirish.",
    duration: '50 min',
    level: "O'rta",
    problem: {
      title: "Sahifa telefonda buzilib ko'rinadi",
      context:
        "Talaba kompyuterda ajoyib ko'rinadigan sahifa tuzdi. Lekin telefonda kontent " +
        "ekrandan tashqariga chiqib ketyapti, matn juda kichik, tugmalarni bosish " +
        "qiyin. Bitta dizayn bilan barcha ekranlarda yaxshi ko'rinish qanday qilinadi?"
    },
    analysis: [
      "Telefon, planshet, monitor — barchasi turli kenglikda",
      "Mobile-first yondashuv: avval kichik ekran, keyin kattalashtirish",
      "Media queries — ekran kengligiga qarab stilni o'zgartirish",
      "Nisbiy birliklar (%, em, rem) absolute (px) o'rniga"
    ],
    theory: [
      {
        h: "Viewport meta tag",
        body:
          "<meta name='viewport' content='width=device-width, initial-scale=1' /> — " +
          "bu mobil brauzerga sahifani moslashtirib ko'rsatishni aytadi. Bo'lmasa, telefon " +
          "saytni desktop kabi 980px deb hisoblaydi va kichraytirib ko'rsatadi."
      },
      {
        h: "Media queries",
        body:
          "@media (max-width: 768px) { ... } — agar ekran 768px dan kichik bo'lsa. " +
          "@media (min-width: 1024px) { ... } — katta ekranlar uchun. " +
          "Standart breakpoints: 480, 768, 1024, 1280."
      },
      {
        h: "Birliklar",
        body:
          "px — fiksirlangan piksel. % — ota elementga nisbatan. em — joriy shrift " +
          "o'lchamiga nisbatan. rem — root (html) shrift o'lchamiga nisbatan. vw/vh — " +
          "viewport kengligi/balandligi (%). Tavsiya: matn uchun rem, layout uchun %."
      },
      {
        h: "Moslashuvchan rasm",
        body:
          "img { max-width: 100%; height: auto; } — rasm konteynerdan tashqari chiqmaydi va " +
          "nisbati saqlanadi."
      },
      {
        h: "Mobile-first CSS",
        body:
          "Default stillar — telefon uchun. Keyin min-width media query bilan kattaroq " +
          "ekranlar uchun qo'shimcha qoidalar yoziladi. Bu kod kichikroq va tezroq bo'ladi."
      }
    ],
    example: {
      html: `<div class="layout">
  <header>Header</header>
  <main>Asosiy kontent</main>
  <aside>Yon panel</aside>
</div>`,
      css: `.layout {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 2fr 1fr;
  }
  header {
    grid-column: 1 / -1;
  }
}

img {
  max-width: 100%;
  height: auto;
}

body { font-size: 16px; }
@media (min-width: 1024px) {
  body { font-size: 17px; }
}`
    },
    task: {
      title: "Vazifa: Mahsulotlar katalogi (responsive)",
      requirements: [
        "Sahifada kamida 6 ta mahsulot kartochkasi",
        "Mobil (≤480px): 1 ustun",
        "Planshet (481—1024px): 2 ustun",
        "Desktop (≥1025px): 3—4 ustun",
        "Rasmlar kartochka ichida moslashuvchan",
        "Mobil ekranda menyu yashirin (hamburger tugma orqali ochiladi)"
      ]
    },
    reflection: [
      "Mobile-first yondashuvi nega afzalroq deb hisoblanadi?",
      "rem va em o'rtasidagi farq qachon muhim?",
      "Qanday hollarda max-width media query, qanday hollarda min-width?"
    ]
  }
];

export function getLessonById(id) {
  return lessons.find((l) => l.id === id);
}
