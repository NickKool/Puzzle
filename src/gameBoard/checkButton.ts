import { updateContinueButtonState } from './continueButton';

interface CheckButtonConfig {
  selectedWords: string[];
  originalWords: string[];
  resultContainer: HTMLDivElement;
  continueButton?: HTMLButtonElement;
}

interface CheckButtonWithUpdateState extends HTMLButtonElement {
  updateState: () => void;
}

function clearPreviousFeedback(resultContainer: HTMLDivElement): void {
  const wordCards = resultContainer.querySelectorAll('.word-card');
  wordCards.forEach((card) => {
    card.classList.remove('word-card--correct', 'word-card--incorrect');
  });
}

function showWordFeedback(
  selectedWords: string[],
  originalWords: string[],
  resultContainer: HTMLDivElement,
): void {
  const wordCards = resultContainer.querySelectorAll('.word-card');

  wordCards.forEach((card, index) => {
    const word = selectedWords[index];
    const isCorrect = word === originalWords[index];

    if (isCorrect) {
      card.classList.add('word-card--correct');
    } else {
      card.classList.add('word-card--incorrect');
    }
  });
}

function updateCheckButtonState(
  checkButton: HTMLButtonElement,
  selectedWords: string[],
  originalWords: string[],
): void {
  const allWordsMoved = selectedWords.length === originalWords.length;
  const newCheckButton = checkButton;
  newCheckButton.disabled = !allWordsMoved;

  if (allWordsMoved) {
    newCheckButton.classList.add('check-button--active');
  } else {
    newCheckButton.classList.remove('check-button--active');
  }
}

function createCheckButton(config: CheckButtonConfig): CheckButtonWithUpdateState {
  const checkButton = document.createElement('button') as CheckButtonWithUpdateState;
  continueButton?: HTMLButtonElement;
}

function createCheckButton(config: CheckButtonConfig): HTMLButtonElement {
  const checkButton = document.createElement('button');
  checkButton.classList.add('check-button');
  checkButton.textContent = 'Check';
  checkButton.disabled = true;

  checkButton.addEventListener('click', () => {
    clearPreviousFeedback(config.resultContainer);

    const userSentence = config.selectedWords.join(' ');
    const correctSentence = config.originalWords.join(' ');
    const isCorrect = userSentence === correctSentence;

    showWordFeedback(config.selectedWords, config.originalWords, config.resultContainer);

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

  // Expose method to update button state
  checkButton.updateState = () => {
    updateCheckButtonState(checkButton, config.selectedWords, config.originalWords);
  };

  return checkButton;
}

export default createCheckButton;
export type { CheckButtonConfig, CheckButtonWithUpdateState };
export type { CheckButtonConfig };
