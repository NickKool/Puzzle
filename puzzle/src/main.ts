import './style.css';
import localCheck from './loginPage/localCheck';
import renderPage from './renderPage';

const container: HTMLDivElement = document.createElement('div');
container.classList.add('container');
document.body.appendChild(container);

localCheck();
renderPage(container);
