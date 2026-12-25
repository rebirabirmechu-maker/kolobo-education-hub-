 import { applyTranslations, getLang, nextLang, setLang } from './i18n.js';
import { dbPut } from '../services/db.service.js';
import { renderLibrary } from '../features/library.js';
import { renderAiTutor } from '../features/ai-tutor.js';
import { renderResults } from '../features/exams.js';

const authView = document.getElementById('auth-view');
const mainShell = document.getElementById('main-shell');
const authForm = document.getElementById('auth-form');
const authNameInput = document.getElementById('auth-name');
const authPinInput = document.getElementById('auth-pin');
const outlet = document.getElementById('route-outlet');
const navButtons = document.querySelectorAll('.nav-btn');
const cycleLangBtn = document.getElementById('cycle-lang-btn');
const lockBtn = document.getElementById('lock-btn');

let activeUser = JSON.parse(localStorage.getItem('kolobo_session') || 'null');

function renderRoute(route = 'dashboard') {
  navButtons.forEach((b) => b.classList.toggle('active', b.dataset.route === route));

  if (route === 'library') return renderLibrary(outlet);
  if (route === 'ai-tutor') return renderAiTutor(outlet);
  if (route === 'results') return renderResults(outlet);

  if (route === 'profile') {
    outlet.innerHTML = `
      <section class="glass-3d card-pad">
        <div class="brand-chip">STUDENT PROFILE</div>
        <h3>👤 ${activeUser?.name || 'Rebira Birmechu'}</h3>
        <p class="muted mt-12">Mana Barumsaa Special Kolobo • Grade 9</p>
      </section>
    `;
    return;
  }

  outlet.innerHTML = `
    <section class="glass-3d card-pad hero-neon">
      <div class="brand-chip">GRADE 9 • ACTIVE</div>
      <h3>Kolobo Education Hub</h3>
      <p class="muted mt-12">Offline-first textbooks, exams, notes & AI tutor ready.</p>
      <div class="grid-2 mt-12">
        <div class="glass-mini"><strong>Math</strong><span>Unit 2: Number System</span></div>
        <div class="glass-mini"><strong>Biology</strong><span>Ch. 2: Kingdom Plantae</span></div>
      </div>
    </section>
  `;
}

function enterApp() {
  authView.classList.remove('active');
  authView.classList.add('hidden');
  mainShell.classList.remove('hidden');
  applyTranslations(activeUser?.name || 'Rebira');
  renderRoute('dashboard');
}

function lockApp() {
  localStorage.removeItem('kolobo_session');
  activeUser = null;
  mainShell.classList.add('hidden');
  authView.classList.remove('hidden');
  authView.classList.add('active');
}

document.querySelectorAll('.chip-btn[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setLang(btn.dataset.lang);
    applyTranslations(authNameInput?.value || 'Rebira');
  });
});

cycleLangBtn?.addEventListener('click', () => {
  nextLang();
  applyTranslations(activeUser?.name || 'Rebira');
});

lockBtn?.addEventListener('click', lockApp);

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => renderRoute(btn.dataset.route));
});

authForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = authNameInput.value.trim() || 'Rebira Birmechu';
  const pin = authPinInput.value.trim();
  if (pin.length < 4) return;

  activeUser = {
    id: 'student-primary',
    name,
    grade: 9,
    school: 'Mana Barumsaa Special Kolobo',
    lang: getLang(),
    updatedAt: Date.now()
  };

  localStorage.setItem('kolobo_session', JSON.stringify(activeUser));
  await dbPut('users', activeUser).catch(() => {});
  authPinInput.value = '';
  enterApp();
});

applyTranslations(activeUser?.name || 'Rebira');
if (activeUser) enterApp();
