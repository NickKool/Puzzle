import showError from './showError';

function inputValid(input: HTMLInputElement): HTMLSpanElement {
  const error = document.createElement('span');
  error.classList.add('input-error');

  const validate = () => {
    input.checkValidity();
    showError(input, error);
  };

  input.addEventListener('input', validate);
  input.addEventListener('blur', validate);

  return error;
}

export default inputValid;
