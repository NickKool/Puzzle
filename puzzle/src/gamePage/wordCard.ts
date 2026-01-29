function createWordCard(word: string, onClick: () => void): HTMLDivElement {
  const card = document.createElement('div');
  card.classList.add('word-card');
  card.textContent = word;

  card.style.setProperty('--char-count', word.length.toString());

  card.addEventListener('click', onClick);

  return card;
}

export default createWordCard;
