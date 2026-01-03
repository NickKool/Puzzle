function checkForm(inputs: HTMLInputElement[], submitButton: HTMLButtonElement): void {
  const button = submitButton;
  const isFormValid = inputs.every((input) => {
    const value = input.value.trim();
    if (value === '') return false;

    // Явная проверка pattern через regex
    const { pattern } = input;
    if (pattern) {
      const regex = new RegExp(pattern);
      return regex.test(value);
    }

    return true;
  });

  button.disabled = !isFormValid;
}
export default checkForm;
