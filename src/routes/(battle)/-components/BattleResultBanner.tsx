import { cn } from "@lib/utils";
import { Character } from "@lib/constants/characters";
import { BattleResult } from "@lib/battle/resolve";
import { Trophy } from "lucide-react";

type BattleResultBannerProps = {
  result: BattleResult;
  left: Character;
  right: Character;
};

export const BattleResultBanner = ({
  result,
  left,
  right,
}: BattleResultBannerProps) => {
  const winnerName =
    result.winner === "left"
      ? left.name
      : result.winner === "right"
        ? right.name
        : null;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 rounded-2xl px-6 py-4",
        result.winner === "draw"
          ? "bg-amber-950/30 ring-1 ring-amber-200/20"
          : "bg-amber-900/30 ring-1 ring-amber-400/40"
      )}
    >
      {result.winner === "draw" ? (
        <>
          <span className="text-lg font-medium tracking-wide text-amber-100">
            Draw!
          </span>
          <span className="text-sm text-amber-200/40">
            Both characters are equally matched
          </span>
        </>
      ) : (
        <>
          <Trophy size={24} className="text-amber-400" />
          <span className="text-lg font-medium tracking-wide text-amber-50">
            {winnerName} wins!
          </span>
          <div className="flex items-center gap-3 text-sm text-amber-200/80">
            <span className="tabular-nums">{result.leftTotal}</span>
            <span>vs</span>
            <span className="tabular-nums">{result.rightTotal}</span>
          </div>
          {result.decidingStat && (
            <span className="text-xs text-amber-200/40">
              Decided by tiebreaker
            </span>
          )}
        </>
      )}
    </div>
  );
};
