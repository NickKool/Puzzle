import createSourceBlock from '../gameBoard/sourceBlock';
import createResultBlock from '../gameBoard/resultBlock';
import createCheckButton from '../gameBoard/checkButton';
import { shuffleArray, splitSentence } from '../gameBoard/utils';
import header from '../page/header';

interface GameState {
  originalWords: string[];
  shuffledWords: string[];
  selectedWords: string[];
}

function createGameBoard(sentence: string): HTMLDivElement {
  const gameState: GameState = {
    originalWords: splitSentence(sentence),
    shuffledWords: [],
    selectedWords: [],
  };

  gameState.shuffledWords = shuffleArray(gameState.originalWords);

  const gameBoard = document.createElement('div');
  gameBoard.classList.add('game-board');

  const { block: resultBlock, container: resultContainer } = createResultBlock();
  const sourceBlock = createSourceBlock(
    gameState.shuffledWords,
    resultContainer,
    gameState.selectedWords,
  );

  const headerElement = header(() => {});
  gameBoard.appendChild(headerElement);
  gameBoard.appendChild(resultBlock);
  gameBoard.appendChild(sourceBlock);

  const checkButton = createCheckButton(gameState.selectedWords, gameState.originalWords);
  gameBoard.appendChild(checkButton);

  return gameBoard;
}

export default createGameBoard;
