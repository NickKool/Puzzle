import gamePageElement from './gamePageElement';

async function renderGamePage(container: HTMLDivElement) {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }

  const gameElement = await gamePageElement();
  container.appendChild(gameElement);
}

export default renderGamePage;
