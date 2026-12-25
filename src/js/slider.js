import { getData } from './api.js';

const PHOTOS_URL = 'https://jsonplaceholder.typicode.com/photos';
const ITEMS_TO_LOAD = 12;

export function initSlider() {
  const viewport = document.querySelector('#slider-viewport');
  const track = document.querySelector('#slider-track');
  const prev = document.querySelector('#slider-prev');
  const next = document.querySelector('#slider-next');
  const counter = document.querySelector('#slider-counter');
  const status = document.querySelector('#slider-status');
  if (!viewport || !track) return;

  let photos = [];
  let index = 0;
  let touchStartX = 0;

  const render = () => {
    track.innerHTML = photos.map((photo, i) => `
      <article class="slide ${i === index ? 'is-active' : ''}" aria-label="Изображение ${i + 1}">
        <img src="${photo.thumbnailUrl}" alt="${escapeHtml(photo.title)}" loading="${i < 3 ? 'eager' : 'lazy'}" />
        <div class="slide-caption">
          <span>PHOTO / ${String(photo.id).padStart(3, '0')}</span>
          <h3>${escapeHtml(photo.title)}</h3>
        </div>
      </article>
    `).join('');
    track.style.transform = `translateX(-${index * viewport.clientWidth}px)`;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
    prev.disabled = index === 0;
    next.disabled = index === photos.length - 1;
    status.textContent = photos.length ? 'Изображения загружены' : 'Нет изображений';
  };

  const move = (direction) => {
    index = Math.max(0, Math.min(photos.length - 1, index + direction));
    render();
  };

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  viewport.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  viewport.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  viewport.addEventListener('touchend', (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
  }, { passive: true });
  window.addEventListener('resize', render);

  getData(PHOTOS_URL, { _limit: ITEMS_TO_LOAD })
    .then((data) => {
      photos = Array.isArray(data) ? data : [];
      render();
    })
    .catch(() => {
      status.textContent = 'Не удалось загрузить фотографии. Проверьте подключение к интернету.';
      track.innerHTML = '<p class="load-error">Сервис изображений временно недоступен.</p>';
      prev.disabled = true;
      next.disabled = true;
    });
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
  }[char]));
}