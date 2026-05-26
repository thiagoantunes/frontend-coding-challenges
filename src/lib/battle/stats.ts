import { Character } from "@lib/constants/characters";

export type BattleStat =
  | "magicalPower"
  | "courage"
  | "wisdom"
  | "cunning"
  | "loyalty";

export const STAT_ORDER: BattleStat[] = [
  "magicalPower",
  "courage",
  "wisdom",
  "cunning",
  "loyalty",
];

export type BattleStats = Record<BattleStat, number>;

const clamp = (value: number) => Math.min(100, Math.max(0, value));

const houseScore = (
  house: string | undefined,
  scores: Record<string, number>,
  noHouseScore = 5
): number => scores[house ?? ""] ?? noHouseScore;

export function calcMagicalPower(character: Character): number {
  let score = 0;
  score += character.wizard ? 40 : 10;
  const ancestry = character.ancestry?.toLowerCase() ?? "";
  if (ancestry === "pure-blood") score += 20;
  else if (ancestry === "half-blood") score += 15;
  else if (ancestry.includes("muggle")) score += 10;
  else score += 5;
  if (character.patronus) score += 15;
  if (character.wand?.wood || character.wand?.core) {
    score += 10;
    if (character.wand?.length && character.wand.length > 10) score += 5;
  }
  return clamp(score);
}

export function calcCourage(character: Character): number {
  let score = 30;
  score += houseScore(character.house, {
    Gryffindor: 30,
    Hufflepuff: 20,
    Ravenclaw: 15,
    Slytherin: 10,
  });
  if (character.hogwartsStaff) score += 15;
  if (character.alive) score += 10;
  return clamp(score);
}

export function calcWisdom(character: Character): number {
  let score = 20;
  if (character.hogwartsStaff) score += 25;
  if (character.patronus) score += 20;
  score += houseScore(character.house, {
    Ravenclaw: 25,
    Slytherin: 15,
    Gryffindor: 10,
    Hufflepuff: 10,
  });
  if (character.wand?.core?.toLowerCase().includes("phoenix")) score += 10;
  return clamp(score);
}

export function calcCunning(character: Character): number {
  let score = 20;
  score += houseScore(character.house, {
    Slytherin: 30,
    Ravenclaw: 15,
    Gryffindor: 10,
    Hufflepuff: 10,
  });
  const aliasCount = character.alternate_names?.length ?? 0;
  score += Math.min(aliasCount * 5, 25);
  if (character.ancestry?.toLowerCase() === "pure-blood") score += 10;
  return clamp(score);
}

export function calcLoyalty(character: Character): number {
  let score = 25;
  score += houseScore(character.house, {
    Hufflepuff: 30,
    Gryffindor: 20,
    Ravenclaw: 10,
    Slytherin: 10,
  });
  if (character.alive) score += 20;
  const species = character.species?.toLowerCase() ?? "";
  if (species === "human") score += 10;
  else if (species === "half-giant") score += 20;
  else if (species === "werewolf") score += 15;
  else if (species === "ghost") score += 5;
  else score += 10;
  if (character.wizard) score += 10;
  return clamp(score);
}

export function calculateStats(character: Character): BattleStats {
  return {
    magicalPower: calcMagicalPower(character),
    courage: calcCourage(character),
    wisdom: calcWisdom(character),
    cunning: calcCunning(character),
    loyalty: calcLoyalty(character),
  };
}

export function totalPower(stats: BattleStats): number {
  return STAT_ORDER.reduce((sum, stat) => sum + stats[stat], 0);
}
