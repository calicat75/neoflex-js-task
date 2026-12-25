const ITEMS = [
  'Item 1 — Alex', 'Item 2 — Olga', 'Item 3 — HTML', 'Item 4 — Anton',
  'Item 5 — CSS', 'Item 6 — JavaScript', 'Item 7 — React',
  'Item 8 — TypeScript', 'Item 9 — Maria', 'Item 10 — Node.js',
];

export function initSearch() {
  const input = document.querySelector('#list-search');
  const list = document.querySelector('#filter-list');
  const count = document.querySelector('#list-count');
  const empty = document.querySelector('#empty-state');
  const clear = document.querySelector('#clear-search');
  if (!input || !list) return;

  const render = () => {
    const query = input.value.trim().toLocaleLowerCase('ru');
    const filtered = ITEMS.filter((item) => item.toLocaleLowerCase('ru').includes(query));
    list.innerHTML = filtered.map((item) => `<li>${item}</li>`).join('');
    count.textContent = `Показано ${filtered.length} из ${ITEMS.length}`;
    empty.hidden = filtered.length !== 0;
  };

  input.addEventListener('input', render);
  clear.addEventListener('click', () => { input.value = ''; render(); input.focus(); });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      input.focus();
    }
  });
  render();
}