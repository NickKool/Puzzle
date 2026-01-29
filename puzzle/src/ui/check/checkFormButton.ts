import checkForm from './checkForm';

function checkFormButton(inputs: HTMLInputElement[], submitButton: HTMLButtonElement): void {
  inputs.forEach((input) => {
    input.addEventListener('input', () => checkForm(inputs, submitButton));
  });

  checkForm(inputs, submitButton);
}

export default checkFormButton;
