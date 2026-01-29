function createResultBlock(): { block: HTMLDivElement; container: HTMLDivElement } {
  const resultBlock = document.createElement('div');
  resultBlock.classList.add('result-words');

  const resultTitle = document.createElement('h3');
  resultTitle.textContent = 'Your sentence:';
  resultBlock.appendChild(resultTitle);

  const resultWordsContainer = document.createElement('div');
  resultWordsContainer.classList.add('result-words-container');
  resultBlock.appendChild(resultWordsContainer);

  return { block: resultBlock, container: resultWordsContainer };
}

export default createResultBlock;
