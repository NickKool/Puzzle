import type { CheckButtonWithUpdateState } from './checkButton';

function cardClick(
  card: HTMLDivElement,
  word: string,
  resultContainer: HTMLDivElement,
  sourceWordsContainer: HTMLDivElement,
  selectedWords: string[],
  checkButton?: CheckButtonWithUpdateState,
): void {
  const isInResult = card.parentElement === resultContainer;

  if (isInResult) {
    const index = selectedWords.indexOf(word);
    if (index > -1) selectedWords.splice(index, 1);

    sourceWordsContainer.appendChild(card);
    card.classList.remove('result-word');
  } else {
    selectedWords.push(word);
    resultContainer.appendChild(card);
    card.classList.add('result-word');
  }

  Object.assign(card.style, {
    transition: 'all 0.3s ease',
  });

  // Clear previous feedback from ALL word cards (both in result and source containers)
  const allWordCards = document.querySelectorAll('.word-card');
  allWordCards.forEach((wordCard) => {
    wordCard.classList.remove('word-card--correct', 'word-card--incorrect');
  });

  // Reset check button text and style
  if (checkButton) {
    const newCheckButton = checkButton;
    newCheckButton.textContent = 'Check';
    newCheckButton.style.backgroundColor = '';
  }

  // Update check button state
  if (checkButton && checkButton.updateState) {
    checkButton.updateState();
  }
}

export default cardClick;
