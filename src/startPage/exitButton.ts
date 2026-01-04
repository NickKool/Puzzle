import { state } from '../state/state';
import createButton from '../ui/button';

function exitButton(onLogout: () => void): HTMLButtonElement {
  const button = createButton('Exit', 'button');
  button.classList.add('logo-form__button-exit');
  button.addEventListener('click', () => {
    state.loggedIn = false;
    state.user = null;
    localStorage.removeItem('user');
    onLogout();
  });
  button.addEventListener('mouseenter', () => {
    button.style.backgroundColor = '#ff4444';
  });
  button.addEventListener('mouseleave', () => {
    button.style.backgroundColor = '';
  });
  return button;
}

export default exitButton;
