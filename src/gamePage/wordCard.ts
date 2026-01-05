function createWordCard(word: string, onClick: () => void): HTMLDivElement {
  const card = document.createElement('div');
  card.classList.add('word-card');
  card.textContent = word;

  const wordLength = word.length;
  const baseWidth = 60;
  const charWidth = 8;
  const padding = 40;

  const calculatedWidth = Math.min(Math.max(baseWidth, wordLength * charWidth + padding), 300);

  card.style.width = `${calculatedWidth}px`;

  if (wordLength > 10) {
    const fontSize = Math.max(12, 16 - Math.floor((wordLength - 10) * 0.5));
    card.style.fontSize = `${fontSize}px`;
  }

  card.addEventListener('click', () => {
    onClick();
  });

  return card;
}

export default createWordCard;
