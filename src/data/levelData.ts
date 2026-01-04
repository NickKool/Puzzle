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
}

interface Round {
  levelData: LevelData;
  words: Word[];
}

interface LevelFile {
  rounds: Round[];
}

async function loadLevelData(level: number): Promise<LevelFile> {
  const response = await fetch(`/src/dataAll/data/wordCollectionLevel${level}.json`);
  if (!response.ok) {
    throw new Error(`Failed to load level ${level}: ${response.statusText}`);
  }
  return (await response.json()) as LevelFile;
}

function getRandomSentence(levelData: LevelFile): string {
  const { rounds } = levelData;
  const randomRound = rounds[Math.floor(Math.random() * rounds.length)];
  const { words } = randomRound;
  const randomWord = words[Math.floor(Math.random() * words.length)];
  return randomWord.textExample;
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

export {
  loadLevelData,
  getRandomSentence,
  getAllSentences,
  type Word,
  type LevelData,
  type Round,
  type LevelFile,
};
