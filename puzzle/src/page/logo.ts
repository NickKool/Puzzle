function createLogo(): HTMLDivElement {
  const logoContainer = document.createElement('div');
  logoContainer.classList.add('logo-container');

  const logo = document.createElement('img');
  logo.src = '/nickkool-JSFE2025Q3/rss-puzzle/puzzle.svg';
  logo.alt = 'Logo';
  logo.classList.add('logo');

  const title = document.createElement('h1');
  title.textContent = 'RSS Puzzle';
  title.classList.add('logo-title');

  logoContainer.appendChild(logo);
  logoContainer.appendChild(title);

  return logoContainer;
}

export default createLogo;
