import { BattleStats, STAT_ORDER, calculateStats, totalPower } from "./stats";
import { Character } from "@lib/constants/characters";

export type BattleResult = {
  winner: "left" | "right" | "draw";
  leftStats: BattleStats;
  rightStats: BattleStats;
  leftTotal: number;
  rightTotal: number;
  decidingStat: string | null;
};

export function resolveBattle(
  left: Character,
  right: Character
): BattleResult {
  const leftStats = calculateStats(left);
  const rightStats = calculateStats(right);
  const leftTotal = totalPower(leftStats);
  const rightTotal = totalPower(rightStats);

  if (leftTotal !== rightTotal) {
    return {
      winner: leftTotal > rightTotal ? "left" : "right",
      leftStats,
      rightStats,
      leftTotal,
      rightTotal,
      decidingStat: null,
    };
  }

  for (const stat of STAT_ORDER) {
    if (leftStats[stat] !== rightStats[stat]) {
      return {
        winner: leftStats[stat] > rightStats[stat] ? "left" : "right",
        leftStats,
        rightStats,
        leftTotal,
        rightTotal,
        decidingStat: stat,
      };
    }
  }

  return {
    winner: "draw",
    leftStats,
    rightStats,
    leftTotal,
    rightTotal,
    decidingStat: null,
  };
}
