import gamePageElement from './gamePageElement';

function renderGamePage(container: HTMLDivElement) {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }

  const gameElement = gamePageElement();
  container.appendChild(gameElement);
}

export default renderGamePage;
