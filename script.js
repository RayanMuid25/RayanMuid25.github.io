const menu = document.querySelector('.menu');
const links = document.querySelector('#links');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!links.classList.contains('open')));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const filters = [...document.querySelectorAll('[data-filter]')];
const entries = [...document.querySelectorAll('.entry')];
function filterBy(type) {
  filters.forEach(b => b.setAttribute('aria-pressed', String(type === b.dataset.filter)));
  let count = 0;
  for (const project of entries) {
    project.hidden = type !== 'All' && !project.dataset.groups.split(' ').includes(type);
    if (!project.hidden) count++;
  }
  document.querySelector('#projects sup').textContent = count;
}
filters.forEach(button => button.addEventListener('click', () => {
  filterBy(button.dataset.filter);
  history.replaceState({filter:button.dataset.filter}, '');
}));
if (entries.length && history.state?.filter) filterBy(history.state.filter);
const views = document.querySelectorAll('[data-view]');
const labels = {0:'Cutaway of the AG35 wing',2:'AG35 wing skin lifted above the internal frame',3:'Branching internal frame of the AG35 wing'};
views.forEach(button => button.addEventListener('click', () => {
  views.forEach(b => b.setAttribute('aria-pressed', String(b===button)));
  const img = document.querySelector('.wing');
  img.src = 'assets/wing'+button.dataset.view+'.webp';
  img.alt = labels[button.dataset.view];
}));
