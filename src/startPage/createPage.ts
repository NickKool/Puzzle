import startPage from './startPage';

function createPage(container: HTMLDivElement, onLogout: () => void): void {
  container.appendChild<HTMLDivElement>(startPage(onLogout));
}

export default createPage;
