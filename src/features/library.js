const GRADE9_BOOKS = [
  { id: 'math9', subject: 'Mathematics', unit: 'Unit 2: The Number System', chapters: 8, offline: true },
  { id: 'bio9', subject: 'Biology', unit: 'Chapter 2: Kingdom of Plantae', chapters: 6, offline: true },
  { id: 'chem9', subject: 'Chemistry', unit: 'Structure of the Atom', chapters: 5, offline: true },
  { id: 'phys9', subject: 'Physics', unit: 'Motion in One Dimension', chapters: 7, offline: true },
  { id: 'eng9', subject: 'English', unit: 'Reading & Grammar', chapters: 10, offline: true },
  { id: 'om9', subject: 'Afaan Oromoo', unit: 'Seerluga fi Ogbarruu', chapters: 8, offline: true }
];

export function renderLibrary(container) {
  container.innerHTML = `
    <section class="glass-3d card-pad">
      <div class="brand-chip">GRADE 9 TEXTBOOKS</div>
      <h3>📚 Digital Library</h3>
      <p class="muted mt-12">Barnoota hunda offline irratti dubbisi.</p>
      <div class="field mt-12">
        <input id="lib-search" type="search" placeholder="Barbaadi (fkn: Math, Biology)..." />
      </div>
      <div id="lib-list" class="stack-gap mt-12"></div>
    </section>
  `;

  const listEl = container.querySelector('#lib-list');
  const searchEl = container.querySelector('#lib-search');

  function draw(filter = '') {
    const q = filter.toLowerCase().trim();
    const items = GRADE9_BOOKS.filter(
      (b) => b.subject.toLowerCase().includes(q) || b.unit.toLowerCase().includes(q)
    );
    listEl.innerHTML = items
      .map(
        (b) => `
        <div class="glass-mini">
          <strong>${b.subject}</strong>
          <span>${b.unit} • ${b.chapters} Chapters</span>
          <span style="color: var(--neon-emerald); font-weight: 700;">● Offline Ready</span>
        </div>
      `
      )
      .join('');
  }

  searchEl.addEventListener('input', (e) => draw(e.target.value));
  draw();
}
