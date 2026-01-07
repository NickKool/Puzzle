import createWordCard from '../gamePage/wordCard';
import cardClick from './cardClick';
import type { CheckButtonWithUpdateState } from './checkButton';

function createSourceBlock(
  shuffledWords: string[],
  resultContainer: HTMLDivElement,
  selectedWords: string[],
  checkButton?: CheckButtonWithUpdateState,
): HTMLDivElement {
  const sourceBlock = document.createElement('div');
  sourceBlock.classList.add('source-words');

  const sourceTitle = document.createElement('h3');
  sourceTitle.textContent = 'Available words:';
  sourceBlock.appendChild(sourceTitle);

  const sourceWordsContainer = document.createElement('div');
  sourceWordsContainer.classList.add('source-words-container');

  shuffledWords.forEach((word) => {
    const card = createWordCard(word, () =>
      cardClick(card, word, resultContainer, sourceWordsContainer, selectedWords, checkButton),
    );
    sourceWordsContainer.appendChild(card);
  });

  sourceBlock.appendChild(sourceWordsContainer);
  return sourceBlock;
}

export default createSourceBlock;
