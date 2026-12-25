// ==========================================
// KOLOBO EDUCATION HUB - CORE APP ENGINE
// ==========================================

const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const quickCards = document.querySelectorAll('.quick-card[data-target]');
const langBtn = document.getElementById('lang-btn');
const welcomeTitle = document.getElementById('welcome-title');
const bookSearch = document.getElementById('book-search');
const subjectCards = document.querySelectorAll('.subject-card');
const aiForm = document.getElementById('ai-form');
const aiInput = document.getElementById('ai-input');
const chatMessages = document.getElementById('chat-messages');

// 1. View Switching (Bottom Nav + Quick Cards)
function switchView(targetId) {
  views.forEach(v => v.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));

  const targetView = document.getElementById(targetId);
  if (targetView) targetView.classList.add('active');

  const activeNav = document.querySelector(`.nav-item[data-target="${targetId}"]`);
  if (activeNav) activeNav.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    switchView(item.dataset.target);
  });
});

quickCards.forEach(card => {
  card.addEventListener('click', () => {
    switchView(card.dataset.target);
  });
});

// 2. Language Switcher (Afaan Oromoo / English / Amharic)
const langs = [
  { code: 'OM', welcome: 'Baga nagaan dhufte, Rebira' },
  { code: 'EN', welcome: 'Welcome back, Rebira' },
  { code: 'AM', welcome: 'እንኳን ደህና መጣህ, ረቢራ' }
];
let currentLangIndex = 0;

langBtn.addEventListener('click', () => {
  currentLangIndex = (currentLangIndex + 1) % langs.length;
  const current = langs[currentLangIndex];
  langBtn.textContent = current.code;
  welcomeTitle.textContent = current.welcome;
  localStorage.setItem('kolobo_lang', current.code);
});

// Load saved language
const savedLang = localStorage.getItem('kolobo_lang');
if (savedLang) {
  const idx = langs.findIndex(l => l.code === savedLang);
  if (idx !== -1) {
    currentLangIndex = idx;
    langBtn.textContent = langs[idx].code;
    welcomeTitle.textContent = langs[idx].welcome;
  }
}

// 3. Books Library Search Filter
if (bookSearch) {
  bookSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    subjectCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'flex' : 'none';
    });
  });
}

// 4. Kolobo AI (Offline Study Assistant)
function getAiResponse(question) {
  const q = question.toLowerCase();

  if (q.includes('number system') || q.includes('rational') || q.includes('irrational')) {
    return '📌 <strong>Unit 2: The Number System (Math Grade 9)</strong><br>• <em>Rational Numbers (ℚ):</em> Lakk. bifa a/b (b ≠ 0) tiin barreeffamuu danda\'an (fkn: 1/2, -3, 0.75).<br>• <em>Irrational Numbers:</em> Lakk. bifa a/b tiin barreeffamuu hin dandeenye (fkn: √2, π).';
  }
  if (q.includes('plantae') || q.includes('plant') || q.includes('bio')) {
    return '🌿 <strong>Chapter 2: Kingdom of Plantae (Biology Grade 9)</strong><br>Biqiltoonni (plants) <em>autotrophs</em> dha — ifa aduu fayyadamuun <strong>photosynthesis</strong> geggeessu. Gareewwan gurguddoon: Bryophytes, Pteridophytes, Gymnosperms, fi Angiosperms.';
  }
  if (q.includes('akkam') || q.includes('nagaa') || q.includes('hi') || q.includes('hello')) {
    return 'Nagaa Rebira! Har\'a barnoota kam qo\'achuu barbaadda? (Math, Biology, Chemistry, Physics, English...)';
  }
  if (q.includes('math') || q.includes('herrega') || q.includes('solve')) {
    return '📐 Herregaaf hima ykn equation kee naaf barreessi. Fakkeenyaaf: <em>"Unit 2 Number System naaf ibsi"</em>.';
  }

  return `Gaaffii kee <strong>"${question}"</strong> hubadheera! Yeroo ammaa <em>Offline Mode</em> irra waanan jiruuf, mata-duree akka <strong>"Number System"</strong>, <strong>"Plantae"</strong>, ykn <strong>"Math"</strong> jedhii na gaafadhu. Yeroo dhiyootti API guutuu itti dabalna!`;
}

function addMessage(html, sender) {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  div.innerHTML = html;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (aiForm) {
  aiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = aiInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    aiInput.value = '';

    setTimeout(() => {
      const reply = getAiResponse(text);
      addMessage(reply, 'ai');
    }, 450);
  });
}

// 5. Notifications Button Demo
const notifBtn = document.getElementById('notif-btn');
if (notifBtn) {
  notifBtn.addEventListener('click', () => {
    alert('🔔 Beeksisa Haaraa:\n• Math Unit 2 Quiz dhiyaachaa jira!\n• Biology Chapter 2 (Kingdom of Plantae) yaadannoon qophaa\'eera.');
  });
}

// 6. Register Service Worker for Offline Support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
