import { useState } from "react";
import { Character } from "@lib/constants/characters";
import { cn } from "@lib/utils";
import { Search } from "lucide-react";

type CharacterPickerProps = {
  characters: Character[];
  selected: Character | null;
  onSelect: (character: Character) => void;
  excludeId?: string;
  label: string;
};

export const CharacterPicker = ({
  characters,
  selected,
  onSelect,
  excludeId,
  label,
}: CharacterPickerProps) => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = characters.filter(
    (c) =>
      c.id !== excludeId &&
      c.image &&
      c.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (selected && !open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="group flex w-full flex-col items-center gap-5"
      >
        <span className="text-sm font-medium tracking-widest text-amber-200 uppercase">
          {label}
        </span>
        <div className="relative h-64 w-48 overflow-hidden rounded-2xl shadow-lg shadow-zinc-950 transition-transform group-hover:scale-105">
          <img
            src={selected.image}
            alt={selected.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-stone-900/20" />
          <span className="absolute bottom-4 left-0 right-0 z-10 text-center text-lg font-light tracking-wide text-amber-50">
            {selected.name}
          </span>
        </div>
        <span className="text-xs text-amber-200/50 transition-colors group-hover:text-amber-200">
          Click to change
        </span>
      </button>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <span className="text-sm font-medium tracking-widest text-amber-200 uppercase">
        {label}
      </span>
      <div className="w-full">
        <div className="relative mb-4">
          <Search
            size={16}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-amber-200/40"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search characters..."
            autoFocus
            className="h-11 w-full rounded-xl border border-amber-200/10 bg-amber-950/20 pr-4 pl-10 text-sm text-amber-50 placeholder:text-amber-200/30 focus:border-amber-200/30 focus:outline-none"
          />
        </div>
        <div className="max-h-80 overflow-y-auto rounded-2xl border border-amber-200/10 bg-amber-950/15 p-1.5">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-amber-200/30">
              No characters found
            </div>
          ) : (
            <div className="flex flex-col gap-0.5">
              {filtered.map((character) => (
                <button
                  key={character.id}
                  onClick={() => {
                    onSelect(character);
                    setOpen(false);
                    setSearch("");
                  }}
                  className={cn(
                    "group/card flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors",
                    "hover:bg-amber-900/25"
                  )}
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg shadow-md shadow-zinc-950">
                    <img
                      src={character.image!}
                      alt={character.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-sm text-amber-50 group-hover/card:text-amber-50">
                      {character.name}
                    </div>
                    {character.house && (
                      <div className="text-xs text-amber-200/50">
                        {character.house}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
