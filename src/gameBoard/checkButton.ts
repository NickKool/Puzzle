import { updateContinueButtonState } from './continueButton';

interface CheckButtonConfig {
  selectedWords: string[];
  originalWords: string[];
  continueButton?: HTMLButtonElement;
}

function createCheckButton(config: CheckButtonConfig): HTMLButtonElement {
  const checkButton = document.createElement('button');
  checkButton.classList.add('check-button');
  checkButton.textContent = 'Check';

  checkButton.addEventListener('click', () => {
    const userSentence = config.selectedWords.join(' ');
    const correctSentence = config.originalWords.join(' ');
    const isCorrect = userSentence === correctSentence;

    if (isCorrect) {
      checkButton.textContent = 'Correct!';
      checkButton.style.backgroundColor = '#4caf50';
    } else {
      checkButton.textContent = 'Try again';
      checkButton.style.backgroundColor = '#e53935';
    }

    // Update continue button state
    if (config.continueButton) {
      updateContinueButtonState(config.continueButton, isCorrect);
    }
  });

  return checkButton;
}

export default createCheckButton;
export type { CheckButtonConfig };
