function cardClick(
  card: HTMLDivElement,
  word: string,
  resultContainer: HTMLDivElement,
  sourceWordsContainer: HTMLDivElement,
  selectedWords: string[],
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
}

export default cardClick;
