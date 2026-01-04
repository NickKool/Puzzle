import title from './title';
import startButton from './startButton';

function basic(container: HTMLDivElement): HTMLDivElement {
  const basicElement = document.createElement('div');
  basicElement.classList.add('basic');

  const titleElement = title();

  const description = document.createElement('p');
  description.className = 'basic__description';
  description.innerHTML =
    'Improve your English by creating sentences from jumbled words.<br>Enjoy varying difficulty levels, a hint system, and a unique puzzle art style.';

  const startButtonElement = startButton(container);

  basicElement.appendChild(titleElement);
  basicElement.appendChild(description);
  basicElement.appendChild(startButtonElement);

  return basicElement;
}

export default basic;
