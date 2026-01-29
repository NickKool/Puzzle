function showError(input: HTMLInputElement, errorElement: HTMLElement): void {
  const error = errorElement;
  if (input.validity.valid) {
    error.textContent = '';
    input.classList.remove('input--invalid');
    return;
  }

  if (input.validity.valueMissing) {
    error.textContent = 'Field is required';
  } else if (input.validity.tooShort) {
    error.textContent = `Minimum length: ${input.minLength}`;
  } else if (input.validity.patternMismatch) {
    error.textContent = input.title;
  }

  input.classList.add('input--invalid');
}

export default showError;
