import createButton from '../ui/button';
import renderGamePage from '../gamePage/renderGamePage';

function startButton(container: HTMLDivElement): HTMLButtonElement {
  const button = createButton('Start Game');
  button.classList.add('basic__start-button');

  button.addEventListener('click', (e) => {
    e.preventDefault();
    renderGamePage(container);
  });

  return button;
}

export default startButton;
