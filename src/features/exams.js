const SAMPLE_EXAM = [
  {
    q: 'Which of the following is an irrational number?',
    options: ['3/4', '0.25', '√2', '-7'],
    answer: 2
  },
  {
    q: 'Which plant group produces flowers and fruits?',
    options: ['Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms'],
    answer: 3
  }
];

export function renderResults(container) {
  let index = 0;
  let score = 0;

  function drawQuestion() {
    if (index >= SAMPLE_EXAM.length) {
      container.innerHTML = `
        <section class="glass-3d card-pad">
          <div class="brand-chip">EXAM COMPLETED</div>
          <h3>📊 Bu'aa Kee: ${score} / ${SAMPLE_EXAM.length}</h3>
          <p class="muted mt-12">Qormaata biraa shaakaluuf irra deebi'i.</p>
          <button id="retry-exam" type="button" class="btn-neon mt-12">Irra Deebi'i</button>
        </section>
      `;
      container.querySelector('#retry-exam').addEventListener('click', () => {
        index = 0;
        score = 0;
        drawQuestion();
      });
      return;
    }

    const item = SAMPLE_EXAM[index];
    container.innerHTML = `
      <section class="glass-3d card-pad">
        <div class="brand-chip">GRADE 9 QUICK EXAM • ${index + 1}/${SAMPLE_EXAM.length}</div>
        <h3>${item.q}</h3>
        <div class="stack-gap mt-12">
          ${item.options
            .map(
              (opt, i) =>
                `<button type="button" class="chip-btn opt-btn" data-idx="${i}" style="text-align:left; padding:12px;">${opt}</button>`
            )
            .join('')}
        </div>
      </section>
    `;

    container.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (Number(btn.dataset.idx) === item.answer) score += 1;
        index += 1;
        drawQuestion();
      });
    });
  }

  drawQuestion();
}
