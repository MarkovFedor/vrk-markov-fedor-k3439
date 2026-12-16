Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
const menuButton = document.querySelector('#menu-button');
const sidebar = document.querySelector('#sidebar');
const tocLinks = [...document.querySelectorAll('.toc a')];
const headings = tocLinks.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1)))).filter(Boolean);

function closeMenu() {
  sidebar.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
tocLinks.forEach(link => link.addEventListener('click', closeMenu));
document.querySelector('#print-button').addEventListener('click', () => window.print());

let scheduled = false;
function updateReadingPosition() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  document.querySelector('#progress').style.width = `${ratio * 100}%`;
  let current = headings[0];
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top <= 145) current = heading;
    else break;
  }
  tocLinks.forEach(link => {
    if (current && decodeURIComponent(link.hash.slice(1)) === current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateReadingPosition); }
}, { passive: true });
window.addEventListener('resize', updateReadingPosition);
updateReadingPosition();

const tableObserver = new ResizeObserver(entries => {
  for (const { target } of entries) target.parentElement.dataset.overflow = String(target.scrollWidth > target.clientWidth + 2);
});
document.querySelectorAll('.table-scroll').forEach(table => tableObserver.observe(table));
