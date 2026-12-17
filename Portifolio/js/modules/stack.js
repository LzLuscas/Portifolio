import { stackItems } from '../data/stack.js';

const activeBtnClass =
  'stack-filter-btn rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition';
const inactiveBtnClass =
  'stack-filter-btn rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 dark:border-[#27272a] dark:bg-[#121217] dark:text-zinc-300 dark:hover:border-zinc-600';

function createStackCard(item) {
  const card = document.createElement('div');
  card.className =
    'rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-violet-400/70 dark:border-[#27272a] dark:bg-[#121217] dark:hover:border-violet-500/50';

  const title = document.createElement('p');
  title.className = 'text-sm font-semibold text-zinc-900 dark:text-zinc-100';
  title.textContent = item.name;

  const category = document.createElement('p');
  category.className = 'mt-1 font-mono text-[10px] text-zinc-500 dark:text-zinc-400';
  category.textContent = item.label;

  card.append(title, category);
  return card;
}

export function initTechStack() {
  const stackGrid = document.getElementById('stack-grid');
  const filterBtns = document.querySelectorAll('.stack-filter-btn');
  if (!stackGrid || !filterBtns.length) return;

  function renderStack(filter) {
    const filtered =
      filter === 'all' ? stackItems : stackItems.filter((item) => item.cat === filter);
    stackGrid.replaceChildren(...filtered.map(createStackCard));
  }

  renderStack('all');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        b.className = inactiveBtnClass;
      });
      btn.className = activeBtnClass;
      renderStack(filter);
    });
  });
}
