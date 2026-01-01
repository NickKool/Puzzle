import logoForm from './form';

function createRegister(container: HTMLDivElement): void {
  const divLogo: HTMLDivElement = document.createElement('div');
  divLogo.classList.add('logo-form');

  container.appendChild<HTMLDivElement>(divLogo);
  divLogo.appendChild<HTMLFormElement>(logoForm());
}

export default createRegister;
