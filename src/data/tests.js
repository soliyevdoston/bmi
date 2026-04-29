export const tests = [
  {
    id: 't-html',
    title: "HTML asoslari",
    description: "Hujjat tuzilmasi, semantik teglar, atributlar.",
    questions: [
      {
        q: "Sahifaning tilini qaysi atribut bilan e'lon qilamiz?",
        options: [
          { t: "<html locale='uz'>" },
          { t: "<html lang='uz'>", correct: true },
          { t: "<meta lang='uz'>" },
          { t: "<lang>uz</lang>" }
        ]
      },
      {
        q: "Quyidagi teglardan qaysi biri semantik hisoblanmaydi?",
        options: [
          { t: "<header>" },
          { t: "<article>" },
          { t: "<div>", correct: true },
          { t: "<section>" }
        ]
      },
      {
        q: "Sahifada nechta <h1> teg bo'lishi tavsiya etiladi?",
        options: [
          { t: "Cheklov yo'q" },
          { t: "Faqat bitta", correct: true },
          { t: "Har bo'limda bittadan" },
          { t: "Kamida ikkita"  }
        ]
      },
      {
        q: "<img> tegida alt atributi nima uchun kerak?",
        options: [
          { t: "Rasm sarlavhasi sifatida" },
          { t: "Brauzer rasmni keshlash uchun" },
          {
            t: "Rasm yuklanmasa va ekran o'qish dasturlari uchun",
            correct: true
          },
          { t: "SEO uchun majburiy emas" }
        ]
      },
      {
        q: "<a href='#section'> nima qiladi?",
        options: [
          { t: "Yangi oynada ochadi" },
          { t: "Tashqi saytga olib boradi" },
          { t: "Bir xil sahifadagi id='section' elementiga o'tkazadi", correct: true },
          { t: "Faylni yuklab oladi" }
        ]
      }
    ]
  },
  {
    id: 't-css',
    title: "CSS — stillar va layout",
    description: "Selektorlar, box model, Flexbox va Grid.",
    questions: [
      {
        q: "box-sizing: border-box; nima qiladi?",
        options: [
          { t: "Border qalinligini olib tashlaydi" },
          {
            t: "width va height ichiga padding va border'ni qo'shib hisoblaydi",
            correct: true
          },
          { t: "Faqat border'ni ko'rinarli qiladi" },
          { t: "Konteynerni yumaloq qiladi" }
        ]
      },
      {
        q: "Flexbox konteynerda elementlarni gorizontal markazga joylashtirish uchun:",
        options: [
          { t: "align-items: center;" },
          { t: "justify-content: center;", correct: true },
          { t: "text-align: center;" },
          { t: "margin: auto;" }
        ]
      },
      {
        q: "CSS o'zgaruvchilari (custom properties) qanday e'lon qilinadi?",
        options: [
          { t: "$primary: #000;" },
          { t: "@primary: #000;" },
          { t: "--primary: #000;", correct: true },
          { t: "var primary = #000;" }
        ]
      },
      {
        q: "Bir o'lchovli moslashuvchan ro'yxat uchun qaysi yondashuv?",
        options: [
          { t: "float" },
          { t: "Flexbox", correct: true },
          { t: "table" },
          { t: "position: absolute" }
        ]
      },
      {
        q: ":hover psevdoklassi qachon faollashadi?",
        options: [
          { t: "Element bosilganda" },
          { t: "Sichqoncha element ustiga kelganda", correct: true },
          { t: "Sahifa yuklanganda" },
          { t: "Element fokusga kirsa"  }
        ]
      }
    ]
  },
  {
    id: 't-js',
    title: "JavaScript asoslari",
    description: "O'zgaruvchilar, funksiyalar, sikllar.",
    questions: [
      {
        q: "Qaysi kalit so'z o'zgarmas qiymat uchun ishlatiladi?",
        options: [
          { t: "let" },
          { t: "var" },
          { t: "const", correct: true },
          { t: "static" }
        ]
      },
      {
        q: "console.log(typeof []) — nima chiqadi?",
        options: [
          { t: "'array'" },
          { t: "'object'", correct: true },
          { t: "'list'" },
          { t: "undefined" }
        ]
      },
      {
        q: "Massivning barcha elementlarini ikkilantirish uchun:",
        options: [
          { t: "arr.filter(x => x * 2)" },
          { t: "arr.map(x => x * 2)", correct: true },
          { t: "arr.forEach(x => x * 2)" },
          { t: "arr.reduce(x => x * 2)" }
        ]
      },
      {
        q: "Arrow funksiya qanday yoziladi?",
        options: [
          { t: "() -> {}" },
          { t: "function => () {}" },
          { t: "() => {}", correct: true },
          { t: ":: () {}" }
        ]
      },
      {
        q: "let a = '5' + 1; — natija nima?",
        options: [
          { t: "6" },
          { t: "'51'", correct: true },
          { t: "Xato" },
          { t: "NaN" }
        ]
      }
    ]
  },
  {
    id: 't-dom',
    title: "DOM va hodisalar",
    description: "Element topish, o'zgartirish, hodisalarga reaksiya.",
    questions: [
      {
        q: "Birinchi mos elementni topish uchun:",
        options: [
          { t: "document.getElement('.cls')" },
          { t: "document.querySelector('.cls')", correct: true },
          { t: "document.findOne('.cls')" },
          { t: "document.select('.cls')" }
        ]
      },
      {
        q: "Element matnini xavfsiz o'zgartirish uchun:",
        options: [
          { t: "el.innerHTML" },
          { t: "el.textContent", correct: true },
          { t: "el.value" },
          { t: "el.text" }
        ]
      },
      {
        q: "Tugmaga 'click' hodisasini ulash uchun:",
        options: [
          { t: "btn.onClick = fn;" },
          { t: "btn.addEventListener('click', fn);", correct: true },
          { t: "btn.bindEvent('click', fn);" },
          { t: "btn.event = fn;" }
        ]
      },
      {
        q: "Forma yuborilganda sahifa qayta yuklanmasligi uchun:",
        options: [
          { t: "return false;" },
          { t: "event.preventDefault();", correct: true },
          { t: "event.stopPropagation();" },
          { t: "form.disabled = true;" }
        ]
      },
      {
        q: "CSS klassni qo'shish/olib tashlash uchun:",
        options: [
          { t: "el.class = '...'" },
          { t: "el.classList.add('cls')", correct: true },
          { t: "el.addClass('cls')" },
          { t: "el.style.class = 'cls'" }
        ]
      }
    ]
  },
  {
    id: 't-forms',
    title: "Formalar va validatsiya",
    description: "Foydalanuvchi ma'lumotlarini qabul qilish va tekshirish.",
    questions: [
      {
        q: "HTML5'da maydon majburiy ekanini bildirish uchun:",
        options: [
          { t: "mandatory" },
          { t: "required", correct: true },
          { t: "must" },
          { t: "validate='true'" }
        ]
      },
      {
        q: "FormData nima uchun ishlatiladi?",
        options: [
          { t: "Forma yaratish uchun" },
          { t: "Forma maydonlarini bir obyektga yig'ish uchun", correct: true },
          { t: "Forma stilini o'zgartirish uchun" },
          { t: "Forma yuborish uchun" }
        ]
      },
      {
        q: "input[type='email'] nimani qiladi?",
        options: [
          { t: "Avtomatik email yuboradi" },
          { t: "Email shaklini brauzer tomonidan tekshiradi", correct: true },
          { t: "Faqat ko'rinishni o'zgartiradi" },
          { t: "Email serverga ulaydi" }
        ]
      },
      {
        q: "Parol uchun input turi:",
        options: [
          { t: "type='password'", correct: true },
          { t: "type='secret'" },
          { t: "type='hidden'" },
          { t: "type='private'" }
        ]
      }
    ]
  },
  {
    id: 't-responsive',
    title: "Responsive dizayn",
    description: "Ekran o'lchamlariga moslashtirish.",
    questions: [
      {
        q: "Mobil brauzer sahifani to'g'ri masshtablashtirish uchun:",
        options: [
          { t: "<meta name='mobile' content='yes'>" },
          {
            t: "<meta name='viewport' content='width=device-width, initial-scale=1'>",
            correct: true
          },
          { t: "<meta name='responsive' content='true'>" },
          { t: "<style>body { width: 100% }</style>" }
        ]
      },
      {
        q: "Ekran 768px dan kichik bo'lsa qoidalarni qo'llash:",
        options: [
          { t: "@media screen <768px {}" },
          { t: "@media (max-width: 768px) {}", correct: true },
          { t: "@if width < 768 {}" },
          { t: "@responsive 768 {}" }
        ]
      },
      {
        q: "Mobile-first yondashuvi nimani anglatadi?",
        options: [
          { t: "Faqat mobil uchun dizayn qilish" },
          {
            t: "Default stillar mobil uchun, keyin min-width media query bilan kattaroq ekranlar",
            correct: true
          },
          { t: "Avval mobil ilova yozish" },
          { t: "max-width media query'lardan foydalanish" }
        ]
      },
      {
        q: "Rasm konteynerdan tashqari chiqmasligi uchun:",
        options: [
          { t: "img { width: 100% }" },
          { t: "img { max-width: 100%; height: auto }", correct: true },
          { t: "img { resize: auto }" },
          { t: "img { display: block }" }
        ]
      }
    ]
  }
];

export function getTestById(id) {
  return tests.find((t) => t.id === id);
}
