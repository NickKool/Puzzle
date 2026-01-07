import { loadLevelData, getFirstSentence, getNextSentence, type LevelFile } from './levelData';

interface GameState {
  currentLevel: number;
  currentSentence: string;
  originalWords: string[];
  shuffledWords: string[];
  selectedWords: string[];
  levelData: LevelFile | null;
}

class GameManager {
  private state: GameState = {
    currentLevel: 1,
    currentSentence: '',
    originalWords: [],
    shuffledWords: [],
    selectedWords: [],
    levelData: null,
  };

  async initializeGame(level: number = 1): Promise<void> {
    this.state.currentLevel = level;
    this.state.levelData = await loadLevelData(level);
    this.state.currentSentence = getFirstSentence(this.state.levelData);
    this.state.originalWords = this.state.currentSentence
      .split(' ')
      .filter((word) => word.length > 0);
    this.state.shuffledWords = GameManager.shuffleArray([...this.state.originalWords]);
    this.state.selectedWords = [];
  }

  private static shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  getCurrentSentence(): string {
    return this.state.currentSentence;
  }

  getOriginalWords(): string[] {
    return [...this.state.originalWords];
  }

  getShuffledWords(): string[] {
    return [...this.state.shuffledWords];
  }

  getSelectedWords(): string[] {
    return [...this.state.selectedWords];
  }

  addSelectedWord(word: string): void {
    this.state.selectedWords.push(word);
  }

  removeSelectedWord(word: string): void {
    const index = this.state.selectedWords.indexOf(word);
    if (index > -1) {
      this.state.selectedWords.splice(index, 1);
    }
  }

  checkAnswer(): boolean {
    const userSentence = this.state.selectedWords.join(' ');
    return userSentence === this.state.currentSentence;
  }

  resetSelection(): void {
    this.state.selectedWords = [];
  }

  nextSentence(): void {
    if (this.state.levelData) {
      const nextSentence = getNextSentence(this.state.levelData, this.state.currentSentence);
      if (nextSentence) {
        this.state.currentSentence = nextSentence;
        this.state.originalWords = this.state.currentSentence
          .split(' ')
          .filter((word) => word.length > 0);
        this.state.shuffledWords = GameManager.shuffleArray([...this.state.originalWords]);
        this.state.selectedWords = [];
      }
    }
  }
}

export const gameManager = new GameManager();
export type { GameState };
