interface Word {
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
  id: number;
  word: string;
  wordTranslate: string;
}

interface LevelData {
  id: string;
  name: string;
  imageSrc: string;
  cutSrc: string;
  author: string;
  year: string;
  rounds: Round[];
}

interface Round {
  levelData: LevelData;
  words: Word[];
}

interface LevelFile {
  rounds: Round[];
}

async function loadLevelData(level: number): Promise<LevelFile> {
  const response = await fetch(
    `/nickkool-JSFE2025Q3/rss-puzzle/data/wordCollectionLevel${level}.json`,
  );
  if (!response.ok) {
    throw new Error(`Failed to load level ${level}: ${response.statusText}`);
  }
  return (await response.json()) as LevelFile;
}

function getFirstSentence(levelData: LevelFile): string {
  const { rounds } = levelData;
  const firstRound = rounds[0];
  const { words } = firstRound;
  const firstWord = words[0];
  return firstWord.textExample;
}

function getNextSentence(levelData: LevelFile, currentSentence: string): string | null {
  const { rounds } = levelData;

  // Найти текущее предложение
  let currentRoundIndex = -1;
  let currentWordIndex = -1;

  for (let i = 0; i < rounds.length; i += 1) {
    const wordIndex = rounds[i].words.findIndex((word) => word.textExample === currentSentence);
    if (wordIndex !== -1) {
      currentRoundIndex = i;
      currentWordIndex = wordIndex;
      break;
    }
  }

  // Если текущее предложение найдено, вернуть следующее
  if (currentRoundIndex !== -1) {
    const currentRound = rounds[currentRoundIndex];
    const nextWordIndex = currentWordIndex + 1;

    // Если есть следующее слово в том же раунде
    if (nextWordIndex < currentRound.words.length) {
      return currentRound.words[nextWordIndex].textExample;
    }

    // Если это было последнее слово в раунде, перейти к следующему раунду
    if (currentRoundIndex + 1 < rounds.length) {
      const nextRound = rounds[currentRoundIndex + 1];
      return nextRound.words[0].textExample;
    }
  }

  // Если текущее предложение не найдено, вернуть первое
  return getFirstSentence(levelData);
}

function getAllSentences(levelData: LevelFile): string[] {
  const sentences: string[] = [];
  levelData.rounds.forEach((round) => {
    round.words.forEach((word) => {
      sentences.push(word.textExample);
    });
  });
  return sentences;
}

export { loadLevelData, getFirstSentence, getNextSentence, getAllSentences };
export type { Word, LevelData, Round, LevelFile };
