import { state } from '../state/state';
import createButton from '../ui/button';

function exitButton(onLogout: () => void): HTMLButtonElement {
  const button = createButton('Exit', 'button');
  button.classList.add('header__button-exit');
  button.addEventListener('click', () => {
    state.loggedIn = false;
    state.user = null;
    localStorage.removeItem('user');
    onLogout();
  });
  return button;
}

export default exitButton;
