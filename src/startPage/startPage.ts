import header from '../page/header';
import basic from '../page/basic';

function startPage(container: HTMLDivElement, onLogout: () => void): HTMLDivElement {
  const divPage = document.createElement('div');
  divPage.classList.add('start-page');

  const headerElement = header(onLogout);
  const basicElement = basic(container);

  divPage.appendChild(headerElement);
  divPage.appendChild(basicElement);

  return divPage;
}

export default startPage;
