export default function About() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Muammoli ta'lim metodikasi</h1>
        <p>
          PBL (Problem-Based Learning) — talabalarni real muammolarni yechish
          orqali o'qitish usuli. Bu sahifada platforma asoslangan didaktik
          tamoyillar va bosqichlar batafsil yoritilgan.
        </p>
      </header>

      <article className="detail">
        <section className="about-block">
          <h2>Muammoli yondashuv nima?</h2>
          <p>
            <strong>Muammoli ta'lim (Problem-Based Learning, PBL)</strong> — bu
            o'qitishning zamonaviy metodologiyasi bo'lib, unda talabalar nazariyani
            avval o'rganib keyin amaliyotda qo'llashdan ko'ra, oldin haqiqiy muammoga
            duch keladilar va uni yechish jarayonida zarur bilim va ko'nikmalarga
            ega bo'ladilar.
          </p>
          <p>
            Bu metodika 1969-yilda Kanadaning McMaster universitetida tibbiyot
            ta'limi uchun ishlab chiqilgan va keyinchalik boshqa sohalarga,
            jumladan informatika va dasturlashga keng tatbiq etilgan.
          </p>
        </section>

        <section className="about-block">
          <h2>PBL bosqichlari</h2>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <div className="step-body">
                <strong>Muammoni taqdim etish</strong>
                <p>Talabalarga real holatdagi muammo beriladi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">2</span>
              <div className="step-body">
                <strong>Tahlil va savollar</strong>
                <p>Talaba muammoning mohiyatini tahlil qiladi, yetishmayotgan bilimlarni aniqlaydi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">3</span>
              <div className="step-body">
                <strong>Bilimlarni izlash</strong>
                <p>Yechim uchun zarur bo'lgan ma'lumotlarni mustaqil qidiradi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">4</span>
              <div className="step-body">
                <strong>Yechim ishlab chiqish</strong>
                <p>Taklif etilgan g'oyalar amaliyotda sinab ko'riladi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">5</span>
              <div className="step-body">
                <strong>Reflektsiya</strong>
                <p>Natija tahlil qilinadi va xulosalar chiqariladi.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="about-block">
          <h2>Web-dasturlashda PBL ning afzalliklari</h2>
          <ul>
            <li>Talaba <strong>passiv tinglovchi emas, faol qatlashuvchi</strong> bo'ladi</li>
            <li>Olingan bilim <strong>uzoq muddat</strong> esda saqlanadi, chunki u kontekstda o'rganilgan</li>
            <li><strong>Tanqidiy fikrlash</strong> va muammoni tahlil qilish ko'nikmasi rivojlanadi</li>
            <li>Real loyihalarga o'xshash <strong>haqiqiy muammolar</strong> bilan ishlaydi</li>
            <li><strong>Mustaqil o'rganish</strong> qobiliyati shakllanadi</li>
            <li><strong>Jamoaviy ish</strong> va kommunikatsiya ko'nikmasi rivojlanadi</li>
          </ul>
        </section>

        <section className="about-block">
          <h2>Platformaning didaktik tuzilmasi</h2>
          <p>
            WebMuammo platformasi quyidagi tartibda qurilgan. Har bir modul
            beshta bosqichdan iborat va talabani muammodan yechimga olib boradi.
          </p>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <div className="step-body">
                <strong>Muammoga kirish</strong>
                <p>Real loyihadagi muammo motivatsion qism sifatida taqdim etiladi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">2</span>
              <div className="step-body">
                <strong>Tahlil</strong>
                <p>Muammoni hal qilish uchun nima bilish kerakligini aniqlash.</p>
              </div>
            </li>
            <li>
              <span className="step-num">3</span>
              <div className="step-body">
                <strong>Nazariy ma'lumot</strong>
                <p>Muammoni hal qilish uchun zarur bo'lgan minimal nazariya beriladi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">4</span>
              <div className="step-body">
                <strong>Amaliy mashq</strong>
                <p>Talaba kod muharririda yechimni mustaqil yozadi va sinab ko'radi.</p>
              </div>
            </li>
            <li>
              <span className="step-num">5</span>
              <div className="step-body">
                <strong>Reflektsiya va baholash</strong>
                <p>Test va statistika orqali kuchli va zaif tomonlarini aniqlaydi.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="about-block">
          <h2>Foydalanilgan adabiyotlar</h2>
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
              Aripov M. M., Begimqulov U. SH. Internet va elektron pochta asoslari. — Toshkent: O'zbekiston, 2003. — 225 b.
            </li>
            <li>
              Tursunov S., Abdullayeva D. Web-texnologiyalar. O'quv qo'llanma. — Toshkent: TATU, 2019. — 184 b.
            </li>
            <li>
              Mavlonov M., Mahkamov B. Zamonaviy ta'lim texnologiyalari. — Toshkent: Fan va texnologiya, 2016. — 312 b.
            </li>
          </ol>
        </section>
      </article>
    </div>
  );
}
