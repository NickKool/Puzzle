import createButton from '../ui/button';
import renderGamePage from '../gamePage/renderGamePage';

function startButton(container: HTMLDivElement): HTMLButtonElement {
  const button = createButton('Start Game');
  button.classList.add('basic__start-button');

  button.addEventListener('mouseenter', () => {
    button.style.backgroundColor = '#60ff44ff';
    button.style.transform = 'scale(1.2)';
    button.style.transition = 'background-color 0.2s ease, transform 0.2s ease';
  });
  button.addEventListener('mouseleave', () => {
    button.style.backgroundColor = '';
    button.style.transform = 'scale(1)';
    button.style.transition = 'background-color 0.2s ease, transform 0.2s ease';
  });

  button.addEventListener('click', (e) => {
    e.preventDefault();
    renderGamePage(container);
  });

  return button;
}

export default startButton;
