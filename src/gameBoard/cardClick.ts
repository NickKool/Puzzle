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

  const allWordCards = document.querySelectorAll('.word-card');
  allWordCards.forEach((wordCard) => {
    wordCard.classList.remove('word-card--correct', 'word-card--incorrect');
  });

  if (checkButton) {
    const newCheckButton = checkButton;
    newCheckButton.textContent = 'Check';
    newCheckButton.style.backgroundColor = '';
  }

  if (checkButton && checkButton.updateState) {
    checkButton.updateState();
  }
}

export default cardClick;
