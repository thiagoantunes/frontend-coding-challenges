import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchCharacters } from "@lib/api/characters";
import { useAppStore } from "@lib/hooks/useAppStore";
import { Character } from "@lib/constants/characters";
import { resolveBattle } from "@lib/battle/resolve";
import { Spinner } from "@lib/components/Spinner";
import { Button } from "@lib/components/Button";
import { Swords } from "lucide-react";
import { CharacterPicker } from "./-components/CharacterPicker";
import { StatComparison } from "./-components/StatComparison";
import { BattleResultBanner } from "./-components/BattleResultBanner";

export const Route = createFileRoute("/(battle)/battle")({
  component: BattleView,
});

function BattleView() {
  const { preferredHouse } = useAppStore();
  const { data: characters, isLoading } = useQuery<Character[]>({
    queryKey: ["characters", preferredHouse],
    queryFn: () => fetchCharacters(preferredHouse),
    staleTime: Infinity,
  });

  const [left, setLeft] = useState<Character | null>(null);
  const [right, setRight] = useState<Character | null>(null);
  const [result, setResult] = useState<ReturnType<typeof resolveBattle> | null>(
    null
  );

  const handleBattle = () => {
    if (!left || !right) return;
    setResult(resolveBattle(left, right));
  };

  const handleReset = () => {
    setLeft(null);
    setRight(null);
    setResult(null);
  };

  if (isLoading || !characters) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-12 px-8 pt-12 pb-20">
      <div className="flex items-center gap-4">
        <Swords size={28} className="text-amber-400" />
        <h2 className="text-3xl font-medium tracking-widest text-amber-50">
          Character Battle
        </h2>
      </div>

      <div className="flex w-full items-start justify-center gap-12">
        <div className="flex-1">
          <CharacterPicker
            characters={characters}
            selected={left}
            onSelect={(c) => {
              setLeft(c);
              setResult(null);
            }}
            excludeId={right?.id}
            label="Fighter 1"
          />
        </div>
        <div className="flex flex-col items-center pt-14">
          <span className="text-3xl font-bold tracking-widest text-amber-200/60">
            VS
          </span>
        </div>
        <div className="flex-1">
          <CharacterPicker
            characters={characters}
            selected={right}
            onSelect={(c) => {
              setRight(c);
              setResult(null);
            }}
            excludeId={left?.id}
            label="Fighter 2"
          />
        </div>
      </div>

      {left && right && !result && (
        <Button onClick={handleBattle} className="px-8 py-2 text-base">
          Battle!
        </Button>
      )}

      {result && left && right && (
        <div className="flex w-full flex-col items-center gap-6">
          <BattleResultBanner result={result} left={left} right={right} />
          <StatComparison
            leftStats={result.leftStats}
            rightStats={result.rightStats}
            decidingStat={result.decidingStat}
          />
          <Button onClick={handleReset} className="mt-4">
            New Battle
          </Button>
        </div>
      )}
    </div>
  );
}
