import createSourceBlock from '../gameBoard/sourceBlock';
import createResultBlock from '../gameBoard/resultBlock';
import createCheckButton, { type CheckButtonConfig } from '../gameBoard/checkButton';
import { createContinueButton, type ContinueButtonConfig } from '../gameBoard/continueButton';
import { shuffleArray, splitSentence } from '../gameBoard/utils';
import { gameManager } from '../data/gameState';
import header from '../page/header';

interface GameState {
  originalWords: string[];
  shuffledWords: string[];
  selectedWords: string[];
}

function createGameBoardElements(gameState: GameState): {
  gameBoard: HTMLDivElement;
  resultBlock: HTMLDivElement;
  sourceBlock: HTMLDivElement;
  headerElement: HTMLElement;
} {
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

  return { gameBoard, resultBlock, sourceBlock, headerElement };
}

function createGameBoardInternal(sentence: string): HTMLDivElement {
  const gameState: GameState = {
    originalWords: splitSentence(sentence),
    shuffledWords: [],
    selectedWords: [],
  };

  gameState.shuffledWords = shuffleArray(gameState.originalWords);

  const { gameBoard } = createGameBoardElements(gameState);

  const continueButtonConfig: ContinueButtonConfig = {
    onContinue: () => {
      gameManager.nextSentence();
      const nextSentence = gameManager.getCurrentSentence();

      const newGameState = gameState;
      newGameState.originalWords = splitSentence(nextSentence);
      newGameState.shuffledWords = shuffleArray(newGameState.originalWords);
      newGameState.selectedWords = [];

      const newGameBoardElement = gameBoard;
      newGameBoardElement.innerHTML = '';
      const newGameBoard = createGameBoardInternal(nextSentence);
      newGameBoardElement.replaceWith(newGameBoard);
    },
  };

  const continueButton = createContinueButton(continueButtonConfig);

  const checkButtonConfig: CheckButtonConfig = {
    selectedWords: gameState.selectedWords,
    originalWords: gameState.originalWords,
    continueButton,
  };

  const checkButton = createCheckButton(checkButtonConfig);

  gameBoard.appendChild(checkButton);
  gameBoard.appendChild(continueButton);

  return gameBoard;
}
function createGameBoard(sentence: string): HTMLDivElement {
  return createGameBoardInternal(sentence);
}

export default createGameBoard;
