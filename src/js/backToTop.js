export function initBackToTop() {
  const button = document.querySelector('#back-to-top');
  if (!button) return;
  const toggle = () => button.classList.toggle('is-visible', window.scrollY > 420);
  window.addEventListener('scroll', toggle, { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  toggle();
}