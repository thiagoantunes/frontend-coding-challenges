import { cn } from "@lib/utils";
import { Character } from "@lib/constants/characters";
import { ToggleFavoriteButton } from "./ToggleFavoriteButton";

type CharacterCardProps = {
  character: Character;
  className?: string;
};

export const CharacterCard = ({ character, className }: CharacterCardProps) => {
  return (
    <article
      className={cn(
        "relative isolate flex h-87.5 flex-col justify-end overflow-hidden rounded-2xl px-3 py-6 shadow-md shadow-zinc-950",
        className
      )}
    >
      <ToggleFavoriteButton characterId={character.id} className="absolute top-2 right-2 z-20" />
      <img
        src={character.image || undefined}
        alt={character.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-stone-900/20"></div>
      <h3 className="z-10 font-light tracking-wide">{character.name}</h3>
    </article>
  );
};
