import '../styles/main.scss';
import { initSlider } from './slider.js';
import { initForm } from './form.js';
import { initSearch } from './search.js';
import { initCurrency } from './currency.js';
import { initBackToTop } from './backToTop.js';

document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initForm();
  initSearch();
  initCurrency();
  initBackToTop();
});