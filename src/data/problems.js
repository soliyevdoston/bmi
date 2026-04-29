export const problems = [
  {
    id: 'p1',
    number: '01',
    title: "Foydalanuvchi avatari ko'rinmaydi",
    module: 'HTML asoslari',
    difficulty: "Oson",
    context:
      "Talaba foydalanuvchi profili sahifasiga avatar qo'ydi: <img src='avatar.jpg'>. " +
      "Lekin rasm yuklanmasa yoki yo'l noto'g'ri bo'lsa, faqat sindirilgan rasm ikoni " +
      "ko'rinadi. Ekran o'qish dasturlari ham bu rasmni tushunmaydi.",
    requirements: [
      "Rasm yuklanmasa, alternativ matn ko'rinsin",
      "Brauzer rasmni o'lchami bilan oldindan rezervatsiya qilsin (CLS muammosi)",
      "Sekin internetda rasm 'lazy' yuklansin"
    ],
    hints: [
      "alt atributi nima uchun kerak?",
      "width va height atributlari rasmga oldindan joy ajratadi",
      "loading='lazy' atributi haqida o'qing"
    ],
    solution: `<img
  src="/avatar.jpg"
  alt="Akmalning profil rasmi"
  width="200"
  height="200"
  loading="lazy"
/>`,
    reflection:
      "alt atributini bo'sh qoldirish (alt='') haqiqatan ham yomonmi? " +
      "Aslida, dekoratsiya rasmlari uchun alt='' to'g'ri yondashuv — bu ekran o'qish " +
      "dasturiga rasmni e'tiborsiz qoldirishni aytadi."
  },
  {
    id: 'p2',
    number: '02',
    title: "Tugma matni ekrandan tashqariga chiqib ketadi",
    module: 'CSS',
    difficulty: "Oson",
    context:
      "Tugmaga uzun matn yozilganda u qo'shni elementni surib qo'yyapti yoki konteynerdan " +
      "tashqariga chiqib ketyapti. Bu hodisa uchta turli tilda ishlaydigan saytda yaqqol " +
      "ko'rinadi. CSS bilan qanday hal qilamiz?",
    requirements: [
      "Tugma kengligi konteynerdan oshmasin",
      "Uzun matn paydo bo'lsa, ... bilan kesilsin",
      "Bir vaqtning o'zida tugma bosish va focus uchun ko'rinishli bo'lsin"
    ],
    hints: [
      "max-width va overflow xususiyatlarini birga qo'llang",
      "text-overflow: ellipsis; faqat overflow: hidden bilan ishlaydi",
      "white-space: nowrap; matnni bitta qatorda ushlab turadi"
    ],
    solution: `.btn {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 8px 16px;
  border: 1px solid #d4d4d4;
  border-radius: 6px;
}`,
    reflection:
      "Matnni kesish doim to'g'ri yechim emas — ba'zida konteynerni o'zini moslashtirish " +
      "yaxshiroq. UX nuqtai nazaridan: foydalanuvchi qisqartirilgan matnni to'liq ko'rishi " +
      "uchun title atributi yoki tooltip qo'shish foydali."
  },
  {
    id: 'p3',
    number: '03',
    title: "Markazlashtirish — eng mashhur muammo",
    module: 'CSS',
    difficulty: "Oson",
    context:
      "Talaba blok ichida matnni gorizontal va vertikal markazga joylashtirmoqchi. " +
      "U margin-top: 50% qildi, lekin ishlamayapti. Eski usullarda absolute + transform " +
      "ishlatilgan. Hozirgi zamonaviy usul nima?",
    requirements: [
      "Matn ham gorizontal, ham vertikal markazda bo'lsin",
      "Konteyner balandligi cheksiz emas, aniq qiymatda",
      "Yondashuv minimal kod bilan amalga oshsin"
    ],
    hints: [
      "Flexbox display: flex; bilan boshlanadi",
      "justify-content — gorizontal o'q",
      "align-items — vertikal o'q (default flex-direction: row uchun)"
    ],
    solution: `.box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  border: 1px solid #e5e5e5;
}`,
    reflection:
      "Markazlashtirishni Grid bilan ham qilish mumkin: display: grid; place-items: center; " +
      "— bu eng qisqa usul. Tanlov bir necha element bormi yoki yo'q ekanligiga bog'liq."
  },
  {
    id: 'p4',
    number: '04',
    title: "Ko'p marta bosilsa ham faqat bir marta sodir bo'ladi",
    module: 'JavaScript',
    difficulty: "O'rta",
    context:
      "Foydalanuvchi 'Yuborish' tugmasini tez-tez bosadi. Server so'rovi bir necha marta " +
      "yuboriladi va dublikat ma'lumotlar paydo bo'ladi. Tugmani vaqtincha bloklash kerak " +
      "(debounce yoki disable). Backendsiz holatda buni qanday qilamiz?",
    requirements: [
      "Birinchi bosishda funksiya ishlasin",
      "Keyingi bosishlar 2 sekund mobaynida e'tiborsiz qolsin",
      "Tugmaning ko'rinishi ham 'kuting' holatiga o'tsin"
    ],
    hints: [
      "Boolean flag (lock) ishlatish mumkin",
      "setTimeout — vaqt o'tgach flag tiklanadi",
      "button.disabled = true; — tugmani vizual o'chirish"
    ],
    solution: `const button = document.querySelector('#submit');
let isLocked = false;

button.addEventListener('click', () => {
  if (isLocked) return;
  isLocked = true;
  button.disabled = true;
  button.textContent = 'Kuting...';

  // asosiy logika
  console.log('Yuborildi');

  setTimeout(() => {
    isLocked = false;
    button.disabled = false;
    button.textContent = 'Yuborish';
  }, 2000);
});`,
    reflection:
      "Bu yondashuv 'throttle' deb ataladi. 'Debounce' bundan farqli — u oxirgi bosishdan " +
      "keyin kutadi (qidiruv maydonlari uchun ideal). Qaysi muammo uchun qaysi yondashuv " +
      "kerakligini bilish — bu muhandislik tafakkuri."
  },
  {
    id: 'p5',
    number: '05',
    title: "Forma yuborilganda sahifa qayta yuklanadi",
    module: 'Formalar',
    difficulty: "Oson",
    context:
      "Talaba qidiruv formasi tuzdi. 'Qidirish' tugmasini bosgach, sahifa to'liq qayta " +
      "yuklanyapti va URL'da ?q=... paydo bo'lyapti. SPA (Single Page App) uchun bu " +
      "noto'g'ri xulq-atvor. Standart forma yuborilishini qanday to'xtatamiz?",
    requirements: [
      "Forma yuborilganda sahifa qayta yuklanmasin",
      "Foydalanuvchi qidiruv natijasini kuta turib darhol ko'rsin",
      "URL o'zgarmasin"
    ],
    hints: [
      "submit hodisasini ushlash kerak",
      "event.preventDefault() — standart harakatni to'xtatadi",
      "FormData — qiymatlarni qulay olish uchun"
    ],
    solution: `const form = document.querySelector('#search');
const results = document.querySelector('#results');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = new FormData(form).get('q');
  results.textContent = "Qidirilmoqda: " + query;
});`,
    reflection:
      "preventDefault keyingi handlerga ham ta'sir qiladimi? Yo'q — u faqat brauzerning " +
      "default xulqini bekor qiladi. Boshqa listenerlarni to'xtatish uchun " +
      "stopPropagation() kerak — lekin uni o'ylab ishlatish kerak."
  },
  {
    id: 'p6',
    number: '06',
    title: "Ro'yxat sahifa yopilsa yo'qoladi",
    module: 'JavaScript',
    difficulty: "O'rta",
    context:
      "Talaba 'Vazifalar' (todo) ilovasini yozdi. Foydalanuvchi vazifalar qo'shadi, " +
      "ammo sahifani yopib qaytib kelganda ro'yxat bo'sh. Backend yo'q — qayerga " +
      "saqlash kerak?",
    requirements: [
      "Vazifalar ro'yxati sahifa yopilgandan keyin ham saqlansin",
      "Sahifa qayta ochilganda avvalgi ro'yxat tiklansin",
      "Vazifa qo'shilganda va o'chirilganda saqlanish avtomatik"
    ],
    hints: [
      "localStorage faqat string saqlaydi",
      "JSON.stringify — obyektni stringga aylantiradi",
      "JSON.parse — stringni obyektga qaytaradi"
    ],
    solution: `const KEY = 'todos';

function load() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

function save(todos) {
  localStorage.setItem(KEY, JSON.stringify(todos));
}

let todos = load();

function add(text) {
  todos = [...todos, { id: Date.now(), text }];
  save(todos);
  render();
}

function remove(id) {
  todos = todos.filter(t => t.id !== id);
  save(todos);
  render();
}`,
    reflection:
      "localStorage cheklov bormi? Ha — odatda 5—10 MB. Katta ma'lumotlar uchun " +
      "IndexedDB qulayroq. Lekin oddiy todo uchun localStorage yetarli."
  },
  {
    id: 'p7',
    number: '07',
    title: "Kun va tun rejimi",
    module: 'CSS + JS',
    difficulty: "O'rta",
    context:
      "Foydalanuvchi sahifa rangini almashtirmoqchi: kun rejimi (oq fon, qora matn) va " +
      "tun rejimi (qora fon, oq matn). Tanlov saqlanib qolsin va sahifa qayta ochilganda " +
      "ham bir xil bo'lsin. Eng samarali yo'l qaysi?",
    requirements: [
      "Tugma orqali rejim almashishsin",
      "Tanlov localStorage'ga saqlansin",
      "Birinchi sahifa yuklanganda flicker (yorug' fonning bir lahzaga ko'rinishi) bo'lmasin"
    ],
    hints: [
      "CSS o'zgaruvchilari (custom properties) eng moslashuvchan usul",
      "data-theme atributi <html> elementiga qo'yiladi",
      "<head> ichida script — sahifa render bo'lishidan oldin ishlaydi"
    ],
    solution: `:root {
  --bg: #ffffff;
  --fg: #0a0a0a;
}
[data-theme="dark"] {
  --bg: #0a0a0a;
  --fg: #ffffff;
}
body {
  background: var(--bg);
  color: var(--fg);
}

// JavaScript:
const saved = localStorage.getItem('theme') || 'light';
document.documentElement.dataset.theme = saved;

document.querySelector('#toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});`,
    reflection:
      "Foydalanuvchi tizim sozlamalarida tun rejimi ulagan bo'lishi mumkin. " +
      "@media (prefers-color-scheme: dark) — buni aniqlaydi. Idealda app uni hurmat " +
      "qilishi va keyin foydalanuvchi tanlovini ustun qo'yishi kerak."
  },
  {
    id: 'p8',
    number: '08',
    title: "Ro'yxat juda katta — sahifa sekin ishlaydi",
    module: 'JavaScript',
    difficulty: "Qiyin",
    context:
      "Talaba 5000 ta yozuvni ekranga chiqarmoqchi. Har bir yozuv uchun yangi DOM " +
      "element yaratish katta vaqt oladi va sahifa qotib qoladi. Backendsiz holatda " +
      "qanday optimallashtiramiz?",
    requirements: [
      "Sahifa muzlamasin (60 fps saqlansin)",
      "Foydalanuvchi 'Yuklanmoqda' xabarini ko'rsin",
      "Ro'yxatni qism-qism (chunked) chiqarish"
    ],
    hints: [
      "DocumentFragment — element to'plamini bir martalik ichkilash",
      "requestAnimationFrame — keyingi kadrgacha ishni kechiktirish",
      "Virtual scrolling — faqat ko'rinuvchi qatorlarni render qilish (ilg'or yondashuv)"
    ],
    solution: `function renderInChunks(items, container, chunkSize = 100) {
  let i = 0;

  function next() {
    const fragment = document.createDocumentFragment();
    const end = Math.min(i + chunkSize, items.length);

    for (; i < end; i++) {
      const div = document.createElement('div');
      div.textContent = items[i];
      fragment.appendChild(div);
    }

    container.appendChild(fragment);

    if (i < items.length) {
      requestAnimationFrame(next);
    }
  }

  next();
}`,
    reflection:
      "Bu muammo 'rendering bottleneck' deb ataladi. React kabi kutubxonalar virtual DOM " +
      "orqali bu masalani yengillashtiradi, lekin tushunish kerak: kompyuterning ham " +
      "chegarasi bor."
  },
  {
    id: 'p9',
    number: '09',
    title: "Tugma faqat bir marta bosilishi kerak",
    module: 'JavaScript',
    difficulty: "Oson",
    context:
      "'Maqolani yoqtirish' tugmasi bor. Foydalanuvchi uni faqat bir marta bosishi mumkin. " +
      "Ikkinchi marta bosilsa, hech narsa sodir bo'lmasin. Server yo'q.",
    requirements: [
      "Birinchi bosishdan keyin tugma o'zgargan ko'rinishga ega bo'lsin",
      "Holat localStorage'da saqlansin",
      "Sahifa qayta ochilsa ham yoqtirish saqlanadi"
    ],
    hints: [
      "localStorage.getItem('liked') — saqlangan qiymatni o'qish",
      "button.disabled = true; — tugmani o'chirish",
      "addEventListener('click', ..., { once: true }) — bir martalik handler"
    ],
    solution: `const button = document.querySelector('#like');
const KEY = 'liked-article-1';

if (localStorage.getItem(KEY)) {
  button.disabled = true;
  button.textContent = 'Yoqdi';
}

button.addEventListener('click', () => {
  localStorage.setItem(KEY, '1');
  button.disabled = true;
  button.textContent = 'Yoqdi';
}, { once: true });`,
    reflection:
      "Frontend cheklov xavfsizlik emas — foydalanuvchi DevTools orqali localStorage'ni " +
      "tozalashi mumkin. Real ilovada server tomonida ham tekshiruv shart."
  },
  {
    id: 'p10',
    number: '10',
    title: "Telefonda hover ishlamaydi",
    module: 'CSS',
    difficulty: "O'rta",
    context:
      "Tugma :hover holatida fon rangi o'zgaradi. Lekin telefonda foydalanuvchi tugmani " +
      "bossa, hover ko'p sekund saqlanib qoladi va boshqa tugmaga o'tganda ham 'yopishib' " +
      "qoladi. Bu sensorli ekranlarda tipik muammo.",
    requirements: [
      "Sichqoncha bilan hover ishlasin",
      "Sensorli ekranda yopishib qolish bo'lmasin",
      "Active holat (bosib turilgan) ham aniq ko'rinsin"
    ],
    hints: [
      "@media (hover: hover) — bu media query faqat haqiqiy hover qurilmalarda ishlaydi",
      ":active — element bosib turilgan vaqt"
    ],
    solution: `.btn {
  background: #fff;
  border: 1px solid #d4d4d4;
  transition: background 120ms;
}

@media (hover: hover) {
  .btn:hover {
    background: #f4f4f5;
  }
}

.btn:active {
  background: #e5e5e5;
}`,
    reflection:
      "Bu nuance — zamonaviy CSS'ning kuchli tomoni. (hover: hover), (pointer: fine), " +
      "(prefers-reduced-motion) kabi media query'lar foydalanuvchi qurilmasi va " +
      "afzalliklariga moslashish imkonini beradi."
  },
  {
    id: 'p11',
    number: '11',
    title: "Forma ma'lumotlari URL orqali yuborilmasin",
    module: 'Formalar',
    difficulty: "Oson",
    context:
      "Login formasi tuzildi. Lekin yuborilganda parol URL'da ?password=... shaklida " +
      "ko'rinib qolyapti. Bu jurnallarga ham yoziladi. Nima sababdan? Va backendsiz " +
      "holatda xavfsizroq qanday ishlaymiz?",
    requirements: [
      "Forma method='post' bilan yoki JS orqali ushlab qolinsin",
      "Parol URL'ga tushmasin",
      "Submit hodisasi ushlab qolinib, JS bilan tekshiruv o'tkazilsin"
    ],
    hints: [
      "GET — ma'lumot URL'da, POST — body'da",
      "JS bilan submit'ni preventDefault qilish — eng zamonaviy yondashuv",
      "Login uchun har doim HTTPS kerak (frontend masalasi emas, lekin bilish kerak)"
    ],
    solution: `<form id="login" method="post">
  <input name="email" type="email" required />
  <input name="password" type="password" required />
  <button>Kirish</button>
</form>

<script>
  document.querySelector('#login').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    // tekshiruv va yuborish
  });
</script>`,
    reflection:
      "Frontend xavfsizlik — bu illyuziya. Haqiqiy himoya server tomonida bo'ladi. " +
      "Lekin frontend xatolar (parol URL'ga tushishi, console.log'ga yozish) ham " +
      "katta zarar yetkazadi."
  },
  {
    id: 'p12',
    number: '12',
    title: "Sahifaning yuklanish tezligi past",
    module: 'Optimizatsiya',
    difficulty: "Qiyin",
    context:
      "Talaba portfolio saytini chiqardi. Lekin sahifa ochilishi 5 sekund vaqt oladi. " +
      "Telefon foydalanuvchilari kutmasdan ketib qolyapti. Backendsiz frontend'da " +
      "qanday optimallashtirish mumkin?",
    requirements: [
      "Rasmlarning tortilish vaqtini kamaytirish",
      "JS va CSS fayllarini kichraytirish",
      "Sahifaga kerak bo'lmagan resurslarni keyinroq yuklash",
      "Birinchi ma'noli kontent (LCP) tezroq paydo bo'lishi"
    ],
    hints: [
      "Rasmlarni .webp formatida saqlash hajmni kamaytiradi",
      "Critical CSS — birinchi ekranga kerakli stillarni inline qilish",
      "loading='lazy' — ko'rinmagan rasmlarni keyinroq yuklash",
      "preload — muhim resurslarni oldinroq yuklash"
    ],
    solution: `<!-- Rasmlarni optimizatsiya qilish -->
<img src="hero.webp" loading="eager" fetchpriority="high" />
<img src="bottom.jpg" loading="lazy" />

<!-- Critical CSS inline -->
<style>
  /* faqat birinchi ekranga kerakli stillar */
  body { margin: 0; font-family: sans-serif; }
  .hero { padding: 40px; }
</style>

<!-- Qolgan stilllar -->
<link rel="stylesheet" href="full.css" media="print" onload="this.media='all'" />

<!-- JS keyingi safar -->
<script src="app.js" defer></script>`,
    reflection:
      "Performance — bu UX masalasi. Foydalanuvchining 53%i 3 sekunddan ortiq kutsa, " +
      "saytni yopib ketadi. Lighthouse, WebPageTest kabi vositalar bilan " +
      "muntazam o'lchash kerak."
  }
];

export function getProblemById(id) {
  return problems.find((p) => p.id === id);
}
