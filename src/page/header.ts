import createLogo from './logo';
import exitButton from '../startPage/exitButton';

function header(onLogout: () => void): HTMLDivElement {
  const headerElement = document.createElement('div');
  headerElement.classList.add('header');

  const logo = createLogo();
  headerElement.appendChild(logo);

  const button = exitButton(onLogout);
  button.classList.add('logo-form__button-exit');
  headerElement.appendChild(button);

  return headerElement;
}

export default header;
