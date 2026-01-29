import { state } from './state/state';
import createRegister from './loginPage/createRegister';
import createPage from './startPage/createPage';

function renderPage(container: HTMLDivElement): void {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }

  if (state.loggedIn) {
    createPage(container, () => renderPage(container));
  } else {
    createRegister(container, () => renderPage(container));
  }
}

export default renderPage;
