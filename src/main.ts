import './style.css';
import createRegister from './loginPage/login';

const container: HTMLDivElement = document.createElement('div');
container.classList.add('container');
document.body.appendChild<HTMLDivElement>(container);

createRegister(container);
