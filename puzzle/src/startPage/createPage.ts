import startPage from './startPage';

function createPage(container: HTMLDivElement, onLogout: () => void): void {
  container.appendChild<HTMLDivElement>(startPage(container, onLogout));
}

export default createPage;
