import './style.css';
import localCheck from './loginPage/localCheck';
import renderPage from './renderPage';

const container: HTMLDivElement = document.createElement('div');
container.classList.add('container');
document.body.appendChild<HTMLDivElement>(container);

localCheck();
renderPage(container);
