import header from '../page/header';
import basic from '../page/basic';

function startPage(divPage: HTMLDivElement, onLogout: () => void): HTMLDivElement {
  const headerElement = header(onLogout);
  const basicElement = basic();

  divPage.appendChild(headerElement);
  divPage.appendChild(basicElement);

  return divPage;
}

export default startPage;
