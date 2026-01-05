function createCheckButton(selectedWords: string[], originalWords: string[]): HTMLButtonElement {
  const checkButton = document.createElement('button');
  checkButton.classList.add('check-button');
  checkButton.textContent = 'Check';

  checkButton.addEventListener('click', () => {
    const userSentence = selectedWords.join(' ');
    const correctSentence = originalWords.join(' ');

    if (userSentence === correctSentence) {
      checkButton.textContent = 'Correct!';
      checkButton.style.backgroundColor = '#4caf50';
    } else {
      checkButton.textContent = 'Try again';
      checkButton.style.backgroundColor = '#e53935';
    }
  });

  return checkButton;
}

export default createCheckButton;
