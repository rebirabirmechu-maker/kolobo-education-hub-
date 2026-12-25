function getOfflineAnswer(prompt) {
  const q = prompt.toLowerCase();
  if (q.includes('number') || q.includes('rational') || q.includes('irrational') || q.includes('math')) {
    return '<strong>Math Unit 2 — The Number System:</strong><br>• <em>Rational (ℚ):</em> a/b (b ≠ 0), fkn: 1/2, -4, 0.75.<br>• <em>Irrational:</em> bifa a/b tiin hin barreeffamu, fkn: √2, π.';
  }
  if (q.includes('plant') || q.includes('bio') || q.includes('photosynthesis')) {
    return '<strong>Biology Ch. 2 — Kingdom of Plantae:</strong><br>Biqiltoonni <em>autotrophs</em> dha; ifa aduu fayyadamuun <strong>photosynthesis</strong> geggeessu. Gareewwan: Bryophytes, Pteridophytes, Gymnosperms, Angiosperms.';
  }
  return `Gaaffii kee <strong>"${prompt}"</strong> hubadheera. Offline mode keessatti <em>"Number System"</em> ykn <em>"Plantae"</em> jedhii na gaafadhu!`;
}

export function renderAiTutor(container) {
  container.innerHTML = `
    <section class="glass-3d card-pad">
      <div class="brand-chip">GEMINI AI TUTOR • OFFLINE FALLBACK</div>
      <h3>🤖 Kolobo AI Tutor</h3>
      <div id="ai-log" class="stack-gap mt-12" style="max-height: 290px; overflow-y: auto;">
        <div class="glass-mini">
          <strong>Kolobo AI</strong>
          <span>Nagaa Rebira! Har'a mata-duree kam qo'achuu barbaadda?</span>
        </div>
      </div>
      <form id="ai-chat-form" class="stack-gap mt-12">
        <div class="field">
          <input id="ai-prompt" type="text" placeholder="Gaaffii kee barreessi..." required />
        </div>
        <button type="submit" class="btn-neon">Ergi</button>
      </form>
    </section>
  `;

  const logEl = container.querySelector('#ai-log');
  const formEl = container.querySelector('#ai-chat-form');
  const inputEl = container.querySelector('#ai-prompt');

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = inputEl.value.trim();
    if (!text) return;

    logEl.innerHTML += `<div class="glass-mini" style="border-color: var(--neon-cyan);"><strong>Ati</strong><span>${text}</span></div>`;
    inputEl.value = '';

    setTimeout(() => {
      logEl.innerHTML += `<div class="glass-mini"><strong>Kolobo AI</strong><span>${getOfflineAnswer(text)}</span></div>`;
      logEl.scrollTop = logEl.scrollHeight;
    }, 300);
  });
}
