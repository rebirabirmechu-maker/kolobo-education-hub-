export const DICT = {
  om: {
    appName: 'Kolobo Education Hub',
    authSubtitle: 'Mana Barumsaa Special Kolobo — Android Digital Hub',
    schoolName: 'Mana Barumsaa Special Kolobo',
    studentNameLabel: 'Maqaa Barataa',
    passcodeLabel: 'Koodii Iccitii (4+)',
    enterHub: 'Hub Seeni',
    navHome: 'Mana',
    navBooks: 'Kitaaba',
    navAI: 'AI Tutor',
    navResults: 'Bu\'aa',
    navProfile: 'Profile',
    greeting: (name) => `Baga nagaan dhufte, ${name}`
  },
  en: {
    appName: 'Kolobo Education Hub',
    authSubtitle: 'Mana Barumsaa Special Kolobo — Android Digital Hub',
    schoolName: 'Mana Barumsaa Special Kolobo',
    studentNameLabel: 'Student Name',
    passcodeLabel: 'Passcode (4+ digits)',
    enterHub: 'Enter Hub',
    navHome: 'Home',
    navBooks: 'Books',
    navAI: 'AI Tutor',
    navResults: 'Results',
    navProfile: 'Profile',
    greeting: (name) => `Welcome back, ${name}`
  },
  am: {
    appName: 'Kolobo Education Hub',
    authSubtitle: 'ማና ባሩምሳ ስፔሻል ኮሎቦ — አንድሮይድ ዲጂታል ሃብ',
    schoolName: 'ማና ባሩምሳ ስፔሻል ኮሎቦ',
    studentNameLabel: 'የተማሪ ስም',
    passcodeLabel: 'የይለፍ ቁጥር (4+)',
    enterHub: 'ግባ',
    navHome: 'መነሻ',
    navBooks: 'መጽሐፍት',
    navAI: 'AI አስተማሪ',
    navResults: 'ውጤት',
    navProfile: 'መገለጫ',
    greeting: (name) => `እንኳን ደህና መጣህ, ${name}`
  }
};

const ORDER = ['om', 'en', 'am'];

export function getLang() {
  return localStorage.getItem('kolobo_lang') || 'om';
}

export function setLang(code) {
  const safe = ORDER.includes(code) ? code : 'om';
  localStorage.setItem('kolobo_lang', safe);
  document.documentElement.lang = safe;
  return safe;
}

export function nextLang() {
  const idx = ORDER.indexOf(getLang());
  return setLang(ORDER[(idx + 1) % ORDER.length]);
}

export function applyTranslations(name = 'Rebira') {
  const lang = getLang();
  const pack = DICT[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof pack[key] === 'string') el.textContent = pack[key];
  });
  const greetEl = document.getElementById('header-greeting');
  if (greetEl) greetEl.textContent = pack.greeting(name.split(' ')[0]);
  const cycleBtn = document.getElementById('cycle-lang-btn');
  if (cycleBtn) cycleBtn.textContent = lang.toUpperCase();
}
