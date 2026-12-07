export const gameLabels = {
  ruleta: "Ruleta",
  raspa: "Raspa y gana",
  carretes: "Máquina de premios",
  quiz: "Quiz",
  regalo: "Regalo sorpresa",
} as const;

export type FairGame = keyof typeof gameLabels;
export type FairGameResult = { game: FairGame; reward: string };

export const fairGames = Object.keys(gameLabels) as FairGame[];
