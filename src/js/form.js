export function initForm() {
  const form = document.querySelector('#auth-form');
  const nameInput = document.querySelector('#full-name');
  const passwordInput = document.querySelector('#password');
  const nameError = document.querySelector('#name-error');
  const passwordError = document.querySelector('#password-error');
  const result = document.querySelector('#form-result');
  const fill = document.querySelector('#strength-fill');
  const strengthLabel = document.querySelector('#strength-label');
  const toggle = document.querySelector('#password-toggle');

  if (!form) return;
  const rules = {
    length: (value) => value.length >= 8,
    number: (value) => /\d/.test(value),
    special: (value) => /[^A-Za-zА-Яа-яЁё0-9\s]/.test(value),
    case: (value) => /[a-zа-яё]/.test(value) && /[A-ZА-ЯЁ]/.test(value),
  };

  const validateName = () => {
    const value = nameInput.value.trim();
    const valid = value.length >= 2 && /^[A-Za-zА-Яа-яЁё]+(?:[ -][A-Za-zА-Яа-яЁё]+)*$/.test(value);
    nameInput.setAttribute('aria-invalid', String(!valid));
    nameError.textContent = value && !valid ? 'Введите имя и фамилию: только буквы, пробел или дефис.' : '';
    return valid;
  };

  const validatePassword = () => {
    const value = passwordInput.value;
    let passed = 0;
    Object.entries(rules).forEach(([name, check]) => {
      const valid = check(value);
      document.querySelector(`[data-rule="${name}"]`)?.classList.toggle('passed', valid);
      if (valid) passed += 1;
    });
    const labels = ['Очень слабый', 'Слабый', 'Средний', 'Хороший', 'Надёжный'];
    fill.style.width = `${passed * 25}%`;
    fill.dataset.level = String(passed);
    strengthLabel.textContent = value ? labels[passed] : 'Введите пароль';
    const valid = passed === 4;
    passwordInput.setAttribute('aria-invalid', String(Boolean(value) && !valid));
    passwordError.textContent = value && !valid ? 'Пароль должен соответствовать всем четырём требованиям.' : '';
    return valid;
  };

  nameInput.addEventListener('input', () => { validateName(); result.textContent = ''; });
  passwordInput.addEventListener('input', () => { validatePassword(); result.textContent = ''; });
  toggle.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    toggle.textContent = isPassword ? 'Скрыть' : 'Показать';
    toggle.setAttribute('aria-label', isPassword ? 'Скрыть пароль' : 'Показать пароль');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameValid = validateName();
    const passwordValid = validatePassword();
    if (nameValid && passwordValid) {
      result.textContent = 'Данные прошли проверку. Форма готова к отправке.';
      result.classList.add('success');
    } else {
      result.textContent = 'Пожалуйста, исправьте ошибки в форме.';
      result.classList.remove('success');
      (nameValid ? passwordInput : nameInput).focus();
    }
  });
}