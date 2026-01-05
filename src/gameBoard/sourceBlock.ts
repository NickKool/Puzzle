import createWordCard from '../gamePage/wordCard';

function createSourceBlock(
  shuffledWords: string[],
  resultContainer: HTMLDivElement,
  selectedWords: string[],
): HTMLDivElement {
  const sourceBlock = document.createElement('div');
  sourceBlock.classList.add('source-words');

  const sourceTitle = document.createElement('h3');
  sourceTitle.textContent = 'Available words:';
  sourceBlock.appendChild(sourceTitle);

  const sourceWordsContainer = document.createElement('div');
  sourceWordsContainer.classList.add('source-words-container');

  shuffledWords.forEach((word) => {
    const card = createWordCard(word, () => {
      selectedWords.push(word);
      sourceWordsContainer.removeChild(card);
      resultContainer.appendChild(card);
      card.style.opacity = '1';
      card.style.cursor = 'default';
    });

    sourceWordsContainer.appendChild(card);
  });

  sourceBlock.appendChild(sourceWordsContainer);
  return sourceBlock;
}

export default createSourceBlock;
