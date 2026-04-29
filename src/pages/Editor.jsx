import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Save } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const TEMPLATES = {
  empty: {
    label: "Bo'sh sahifa",
    html: `<h1>Salom, dunyo!</h1>\n<p>Sahifa shu yerdan boshlanadi.</p>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  color: #0a0a0a;\n}\n\nh1 {\n  margin: 0 0 12px;\n}`,
    js: `console.log('Sahifa yuklandi');`
  },
  counter: {
    label: 'Hisoblagich',
    html: `<div class="counter">\n  <button id="dec">−</button>\n  <span id="val">0</span>\n  <button id="inc">+</button>\n</div>`,
    css: `body {\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n  font-family: system-ui;\n}\n\n.counter {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  font-size: 32px;\n}\n\nbutton {\n  width: 44px;\n  height: 44px;\n  border-radius: 8px;\n  border: 1px solid #d4d4d4;\n  background: #fff;\n  font-size: 20px;\n  cursor: pointer;\n}\n\nbutton:hover {\n  background: #f4f4f5;\n}`,
    js: `let count = 0;\nconst val = document.getElementById('val');\n\ndocument.getElementById('inc').addEventListener('click', () => {\n  count++;\n  val.textContent = count;\n});\n\ndocument.getElementById('dec').addEventListener('click', () => {\n  if (count > 0) count--;\n  val.textContent = count;\n});`
  },
  todo: {
    label: "Vazifalar ro'yxati",
    html: `<div class="app">\n  <h1>Vazifalar</h1>\n  <form id="form">\n    <input id="input" placeholder="Yangi vazifa..." />\n    <button>Qo'shish</button>\n  </form>\n  <ul id="list"></ul>\n</div>`,
    css: `body { font-family: system-ui; padding: 24px; max-width: 480px; margin: 0 auto; }\nh1 { margin: 0 0 16px; }\nform { display: flex; gap: 8px; margin-bottom: 16px; }\ninput { flex: 1; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 6px; font: inherit; }\nbutton { padding: 8px 14px; border: 1px solid #0a0a0a; background: #0a0a0a; color: #fff; border-radius: 6px; cursor: pointer; }\nul { list-style: none; padding: 0; }\nli { display: flex; justify-content: space-between; padding: 10px 12px; border: 1px solid #e5e5e5; border-radius: 6px; margin-bottom: 6px; }\nli button { background: transparent; color: #525252; border: none; cursor: pointer; }`,
    js: `const form = document.getElementById('form');\nconst input = document.getElementById('input');\nconst list = document.getElementById('list');\n\nlet items = JSON.parse(localStorage.getItem('todos') || '[]');\nrender();\n\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  if (!input.value.trim()) return;\n  items.push({ id: Date.now(), text: input.value.trim() });\n  save(); render();\n  input.value = '';\n});\n\nfunction render() {\n  list.innerHTML = '';\n  items.forEach((it) => {\n    const li = document.createElement('li');\n    li.textContent = it.text;\n    const btn = document.createElement('button');\n    btn.textContent = '×';\n    btn.onclick = () => { items = items.filter(x => x.id !== it.id); save(); render(); };\n    li.appendChild(btn);\n    list.appendChild(li);\n  });\n}\n\nfunction save() { localStorage.setItem('todos', JSON.stringify(items)); }`
  },
  form: {
    label: 'Forma va validatsiya',
    html: `<form id="signup">\n  <h2>Ro'yxatdan o'tish</h2>\n  <label>Email <input name="email" type="email" required /></label>\n  <label>Parol <input name="password" type="password" minlength="6" required /></label>\n  <button>Ro'yxatdan o'tish</button>\n  <p id="msg"></p>\n</form>`,
    css: `body { font-family: system-ui; padding: 24px; max-width: 360px; margin: 0 auto; }\nform { display: flex; flex-direction: column; gap: 12px; }\nlabel { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\ninput { padding: 9px 12px; border: 1px solid #d4d4d4; border-radius: 6px; font: inherit; }\nbutton { padding: 10px; border: none; background: #0a0a0a; color: #fff; border-radius: 6px; cursor: pointer; }\n#msg { margin: 0; font-size: 14px; }`,
    js: `const form = document.getElementById('signup');\nconst msg = document.getElementById('msg');\n\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const data = Object.fromEntries(new FormData(form));\n  msg.style.color = '#166534';\n  msg.textContent = "Muvaffaqiyatli: " + data.email;\n});`
  },
  calculator: {
    label: 'Kalkulyator',
    html: `<div class="calc">\n  <input id="display" readonly />\n  <div class="grid">\n    <button data-k="7">7</button><button data-k="8">8</button><button data-k="9">9</button><button data-k="/">÷</button>\n    <button data-k="4">4</button><button data-k="5">5</button><button data-k="6">6</button><button data-k="*">×</button>\n    <button data-k="1">1</button><button data-k="2">2</button><button data-k="3">3</button><button data-k="-">−</button>\n    <button data-k="0">0</button><button data-k=".">.</button><button id="eq">=</button><button data-k="+">+</button>\n    <button id="clr">C</button>\n  </div>\n</div>`,
    css: `body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #fafafa; font-family: system-ui; }\n.calc { background: #fff; padding: 16px; border-radius: 12px; border: 1px solid #e5e5e5; }\n#display { width: 100%; padding: 12px; font-size: 22px; text-align: right; border: 1px solid #e5e5e5; border-radius: 6px; margin-bottom: 12px; }\n.grid { display: grid; grid-template-columns: repeat(4, 60px); gap: 8px; }\nbutton { height: 50px; border: 1px solid #d4d4d4; background: #fff; border-radius: 6px; font-size: 17px; cursor: pointer; }\nbutton:hover { background: #f4f4f5; }\n#clr { grid-column: 1 / -1; }`,
    js: `const display = document.getElementById('display');\n\ndocument.querySelectorAll('[data-k]').forEach((b) => {\n  b.addEventListener('click', () => { display.value += b.dataset.k; });\n});\n\ndocument.getElementById('eq').addEventListener('click', () => {\n  try {\n    display.value = String(eval(display.value));\n  } catch {\n    display.value = 'Xato';\n  }\n});\n\ndocument.getElementById('clr').addEventListener('click', () => {\n  display.value = '';\n});`
  }
};

const TABS = [
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'js', label: 'JavaScript' }
];

function buildSrcDoc({ html, css, js }) {
  return `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8" />
<style>${css}</style>
</head>
<body>
${html}
<script>
try {
${js}
} catch (e) {
  document.body.insertAdjacentHTML('beforeend', '<pre style="color:#991b1b;background:#fef2f2;padding:12px;border:1px solid #991b1b;margin-top:12px;font-family:monospace;font-size:13px;">' + e.message + '</pre>');
}
</script>
</body>
</html>`;
}

export default function Editor() {
  const [code, setCode] = useLocalStorage('webmuammo:editor', TEMPLATES.empty);
  const [tab, setTab] = useState('html');
  const [srcDoc, setSrcDoc] = useState('');
  const [toast, setToast] = useState('');
  const toastRef = useRef(null);

  // Auto-run on mount and when run is triggered
  useEffect(() => {
    setSrcDoc(buildSrcDoc(code));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = () => setSrcDoc(buildSrcDoc(code));

  const reset = () => {
    if (confirm("Kod tozalansinmi?")) {
      setCode(TEMPLATES.empty);
      setSrcDoc(buildSrcDoc(TEMPLATES.empty));
    }
  };

  const save = () => {
    // already auto-saved via useLocalStorage; show toast
    showToast("Saqlandi");
  };

  const loadTemplate = (key) => {
    if (!key) return;
    const tpl = TEMPLATES[key];
    if (!tpl) return;
    setCode({ html: tpl.html, css: tpl.css, js: tpl.js });
    setSrcDoc(buildSrcDoc(tpl));
  };

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(''), 1800);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Kod muharriri</h1>
        <p>
          HTML, CSS va JavaScript kodini yozing, "Ishga tushirish" tugmasi orqali
          natijasini ko'ring. Kod brauzeringizda avtomatik saqlanadi.
        </p>
      </header>

      <div className="editor-bar">
        <select
          className="select"
          onChange={(e) => loadTemplate(e.target.value)}
          defaultValue=""
        >
          <option value="">Shablonni tanlash…</option>
          {Object.entries(TEMPLATES).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <button className="btn btn-primary" onClick={run}>
          <Play size={15} strokeWidth={1.5} /> Ishga tushirish
        </button>
        <button className="btn btn-secondary" onClick={reset}>
          <RotateCcw size={15} strokeWidth={1.5} /> Tozalash
        </button>
        <button className="btn btn-secondary" onClick={save}>
          <Save size={15} strokeWidth={1.5} /> Saqlash
        </button>
      </div>

      <div className="editor-grid">
        <div className="editor-side">
          <div className="editor-tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`editor-tab${tab === t.id ? ' active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          {TABS.map((t) => (
            <textarea
              key={t.id}
              className={`editor-textarea${tab === t.id ? ' active' : ''}`}
              value={code[t.id]}
              spellCheck={false}
              onChange={(e) => setCode({ ...code, [t.id]: e.target.value })}
              placeholder={`${t.label} kodi shu yerga...`}
            />
          ))}
        </div>
        <div className="editor-preview">
          <div className="preview-bar">Natija</div>
          <iframe
            className="preview-frame"
            srcDoc={srcDoc}
            sandbox="allow-scripts allow-modals"
            title="preview"
          />
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
