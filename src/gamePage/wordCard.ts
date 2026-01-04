function createWordCard(word: string, onClick: () => void): HTMLDivElement {
  const card = document.createElement('div');
  card.className = 'word-card';
  card.textContent = word;

  card.addEventListener('click', () => {
    onClick();
  });

  return card;
}

export default createWordCard;
