import createGameBoard from './gameBoard';
import { gameManager } from '../data/gameState';

async function gamePageElement(): Promise<HTMLDivElement> {
  const gameDiv = document.createElement('div');
  gameDiv.classList.add('game-container');

  try {
    await gameManager.initializeGame(1);

    const currentSentence = gameManager.getCurrentSentence();

    const gameBoard = createGameBoard(currentSentence);
    gameDiv.appendChild(gameBoard);
  } catch (error) {
    const errorMessage = document.createElement('div');
    errorMessage.textContent = 'Error loading game. Please try again later.';
    errorMessage.style.color = 'red';
    errorMessage.style.textAlign = 'center';
    errorMessage.style.padding = '20px';
    gameDiv.appendChild(errorMessage);
  }

  return gameDiv;
}

export default gamePageElement;
