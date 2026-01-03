import logoForm from './logoForm';

function createRegister(container: HTMLDivElement, onRender: () => void): void {
  const divLogo: HTMLDivElement = document.createElement('div');
  divLogo.classList.add('logo-form');

  container.appendChild<HTMLDivElement>(divLogo);
  divLogo.appendChild<HTMLFormElement>(logoForm(onRender));
}

export default createRegister;
