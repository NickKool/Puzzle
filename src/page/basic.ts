import { state } from '../state/state';

function basic(): HTMLDivElement {
  const basicElement = document.createElement('div');
  basicElement.classList.add('basic');

  const title = document.createElement('h2');
  title.className = 'basic__title';
  title.textContent = `Welcome, ${state.user?.name} ${state.user?.surname}!`;

  const description = document.createElement('p');
  description.className = 'basic__description';
  description.innerHTML =
    'Improve your English by creating sentences from jumbled words.<br>Enjoy varying difficulty levels, a hint system, and a unique puzzle art style.';

  basicElement.appendChild(title);
  basicElement.appendChild(description);

  return basicElement;
}

export default basic;
