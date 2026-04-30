# WebMuammo

Web-dasturlash fanini o'qitishda muammoli yondashuvga (Problem-Based Learning, PBL)
asoslangan o'qitish metodikasini amaliy ravishda namoyon etuvchi interaktiv
o'quv platformasi.

Bitiruv malakaviy ishi (BMI) doirasida ishlab chiqilgan. Backend talab
qilmaydi — barcha foydalanuvchi ma'lumotlari (progress, kod, test natijalari)
brauzerning `localStorage`ida saqlanadi.

## Texnologiyalar

- **React 18 + Vite** — frontend
- **React Router v6** — sahifalararo navigatsiya
- **Lucide React** — chiziqli iconlar
- **Vanilla CSS** — minimalistik, monoxrom dizayn tizimi

## Ishga tushirish

```bash
npm install
npm run dev
```

Sahifa `http://localhost:5173/` manzilida ochiladi.

## Ishlab chiqarish uchun build

```bash
npm run build
npm run preview
```

## Vercel'ga deploy qilish

Loyiha Vercel uchun to'liq tayyorlangan (`vercel.json` mavjud).

1. Loyihani GitHub repositoriyasiga push qiling
2. [vercel.com](https://vercel.com) → **New Project** → repositoriyani tanlang
3. Vercel `vite` framework'ini avtomatik aniqlaydi
4. **Deploy** tugmasini bosing

Yoki Vercel CLI orqali:

```bash
npm install -g vercel
vercel
```

`vercel.json` SPA marshrutlash uchun sozlangan, shuning uchun `/darslar/...`,
`/muammolar/...` kabi ichki manzillar to'g'ridan-to'g'ri ochilishi mumkin.

## Loyiha tuzilmasi

```
src/
├── components/    # Sidebar, Layout
├── data/          # lessons.js, problems.js, tests.js — barcha kontent
├── hooks/         # useLocalStorage, useProgress
├── pages/         # 10 ta sahifa
├── styles/        # global.css (dizayn tizimi)
├── App.jsx        # marshrutlash
└── main.jsx       # entry point
```

## PBL metodikasi

Har bir modul beshta bosqichdan iborat:

1. **Muammoli vaziyat** — real loyihadagi muammo
2. **Tahlil** — yetishmayotgan bilimlarni aniqlash
3. **Nazariya** — minimal kerakli ma'lumot
4. **Amaliyot** — yechimni mustaqil yozish
5. **Reflektsiya** — xulosa va tushunchani mustahkamlash

Batafsil ma'lumot platformaning **Metodika** sahifasida.
