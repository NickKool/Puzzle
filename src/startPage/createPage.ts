import startPage from './startPage';

function createPage(container: HTMLDivElement, onLogout: () => void): void {
  const divPage: HTMLDivElement = document.createElement('div');
  divPage.classList.add('start-page');

  container.appendChild<HTMLDivElement>(divPage);
  divPage.appendChild<HTMLDivElement>(startPage(divPage, onLogout));
}

export default createPage;
