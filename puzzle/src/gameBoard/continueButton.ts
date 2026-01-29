interface ContinueButtonConfig {
  onContinue: () => void;
}

function createContinueButton(config: ContinueButtonConfig): HTMLButtonElement {
  const continueButton = document.createElement('button');
  continueButton.classList.add('continue-button');
  continueButton.textContent = 'Continue';
  continueButton.disabled = true;

  continueButton.addEventListener('click', () => {
    if (!continueButton.disabled) {
      config.onContinue();
    }
  });

  return continueButton;
}

function updateContinueButtonState(button: HTMLButtonElement, isCorrect: boolean): void {
  const newButton = button;
  if (isCorrect) {
    newButton.disabled = false;
    newButton.classList.add('continue-button--active');
  } else {
    newButton.disabled = true;
    newButton.classList.remove('continue-button--active');
  }
}

export { createContinueButton, updateContinueButtonState };
export type { ContinueButtonConfig };
