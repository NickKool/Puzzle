import { state } from '../state/state';
import createButton from '../ui/button';

function startPage(onLogout: () => void): HTMLDivElement {
  const container = document.createElement('div');
  const title = document.createElement('h2');
  title.textContent = `Добро пожаловать, ${state.user?.name} ${state.user?.surname}!`;

  const button = createButton('Exit', 'button');
  button.classList.add('logo-form__button');
  button.addEventListener('click', () => {
    state.loggedIn = false;
    state.user = null;
    localStorage.removeItem('user');
    onLogout();
  });

  container.appendChild(title);
  container.appendChild(button);

  return container;
}

export default startPage;
