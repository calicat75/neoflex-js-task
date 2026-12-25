import { getData } from './api.js';
import { CURRENCIES, CURRENCY_API_URL, CURRENCY_REFRESH_MS } from './config.js';

export function initCurrency() {
  const grid = document.querySelector('#currency-grid');
  const updated = document.querySelector('#currency-updated');
  const note = document.querySelector('#currency-note');
  const refresh = document.querySelector('#currency-refresh');
  if (!grid) return;

  let isLoading = false;

  const renderMessage = (message) => {
    grid.innerHTML = `<article class="currency-card currency-message">${message}</article>`;
  };

  async function loadCurrencies() {
    if (isLoading) return;
    isLoading = true;
    refresh.disabled = true;
    refresh.textContent = 'Загрузка…';
    renderMessage('Получаем актуальные курсы валют…');

    try {
      const data = await getData(CURRENCY_API_URL);
      if (data.result !== 'success' || data.base_code !== 'RUB' || !data.rates) {
        throw new Error(data['error-type'] || 'Некорректный ответ API');
      }

      const successful = CURRENCIES
        .filter((currency) => Number.isFinite(Number(data.rates[currency.code])) && Number(data.rates[currency.code]) > 0)
        .map((currency) => ({ ...currency, rate: 1 / Number(data.rates[currency.code]) }));

      if (!successful.length) throw new Error('В ответе API нет нужных валют');

      grid.innerHTML = successful.map((currency) => `
        <article class="currency-card">
          <div class="currency-symbol">${currency.symbol}</div>
          <div class="currency-info"><strong>${currency.code}</strong><span>${currency.name}</span></div>
          <div class="currency-rate">${currency.rate.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}<small>₽</small></div>
        </article>
      `).join('');

      const apiDate = data.time_last_update_utc
        ? new Date(data.time_last_update_utc).toLocaleString('ru-RU')
        : new Date().toLocaleString('ru-RU');
      updated.textContent = `Дата курса: ${apiDate}`;
      note.innerHTML = 'Источник: <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">ExchangeRate-API</a>.';
    } catch (error) {
      renderMessage('Не удалось получить курсы. Проверьте подключение к интернету и попробуйте ещё раз.');
      updated.textContent = 'Ошибка загрузки';
      note.textContent = `Ошибка: ${error.message}`;
    } finally {
      isLoading = false;
      refresh.disabled = false;
      refresh.textContent = 'Обновить курсы ↻';
    }
  }

  refresh.addEventListener('click', loadCurrencies);
  loadCurrencies();
  window.setInterval(loadCurrencies, CURRENCY_REFRESH_MS);
}