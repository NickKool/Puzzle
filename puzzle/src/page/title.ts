import { state } from '../state/state';

function title(): HTMLHeadingElement {
  const titleElement = document.createElement('h2');
  titleElement.className = 'basic__title';
  titleElement.textContent = `Welcome, ${state.user?.name} ${state.user?.surname}!`;
  return titleElement;
}
export default title;
