import { getRouteApi } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Button } from "@lib/components/Button";
import { CharacterFilterType } from "@lib/constants/filters";

const filterButtons: { filterKey: CharacterFilterType | undefined; label: string }[] = [
  { filterKey: undefined, label: "All Characters" },
  { filterKey: "students", label: "Students" },
  { filterKey: "staff", label: "Staff" },
  { filterKey: "favorite", label: "Favorite" },
];

const routeApi = getRouteApi("/(characters)/");

export const CharactersFilters = () => {
  const navigate = routeApi.useNavigate();
  const { filterBy, search } = routeApi.useSearch();

  const setFilterBy = (filterBy?: CharacterFilterType) =>
    navigate({
      search: (old) => ({ ...old, filterBy }),
      replace: true,
    });

  const setSearch = (search?: string) =>
    navigate({
      search: (old) => ({ ...old, search: search || undefined }),
      replace: true,
    });

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-full max-w-sm">
        <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-amber-200/40" />
        <input
          type="text"
          value={search ?? ""}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search characters..."
          className="h-9 w-full rounded-xl border border-amber-200/10 bg-amber-950/20 pr-9 pl-9 text-sm text-amber-50 placeholder:text-amber-200/30 focus:border-amber-200/30 focus:outline-none"
        />
        {search && (
          <button
            onClick={() => setSearch(undefined)}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-amber-200/40 hover:text-amber-200"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>
      <nav className="flex items-center gap-x-1 overflow-x-auto rounded-xl bg-amber-950/20 text-sm">
        {filterButtons.map(({ filterKey, label }) => (
          <Button
            key={label}
            onClick={() => setFilterBy(filterKey)}
            active={filterBy === filterKey}
            className="font-mono font-normal"
          >
            {label}
          </Button>
        ))}
      </nav>
    </div>
  );
};
