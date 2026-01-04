import title from './title';

function basic(): HTMLDivElement {
  const basicElement = document.createElement('div');
  basicElement.classList.add('basic');

  const titleElement = title();

  const description = document.createElement('p');
  description.className = 'basic__description';
  description.innerHTML =
    'Improve your English by creating sentences from jumbled words.<br>Enjoy varying difficulty levels, a hint system, and a unique puzzle art style.';

  basicElement.appendChild(titleElement);
  basicElement.appendChild(description);

  return basicElement;
}

export default basic;
