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
const expand = document.querySelector('.expand');
if (expand) {
  const roles = document.querySelector('#roles');
  const group = roles || document.querySelector('.story');
  const panels = [...group.querySelectorAll('details')];
  const allOpen = () => panels.every(panel => panel.open);
  const sync = () => {
    expand.textContent = (allOpen() ? 'Collapse all' : 'Expand all') + (roles ? ' roles' : '');
  };
  panels.forEach(panel => panel.addEventListener('toggle', sync));
  expand.addEventListener('click', () => {
    const open = !allOpen();
    panels.forEach(panel => { panel.open = open; });
    sync();
  });
  sync();
  expand.hidden = false;
}
