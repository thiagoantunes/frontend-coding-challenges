# Frontend Coding Challenge — Internal Reference

This repository is the **complete reference implementation** (answer key) for the frontend coding challenge. Use it to compare candidate submissions and evaluate their work against the scoring rubric below.

The candidate-facing repo is [frontend-coding-challenges](https://github.com/Prosigliere/frontend-coding-challenges).

## Getting Started

```bash
pnpm install
```

Create a `.env` file:

```
VITE_HARRY_POTTER_API_URL=https://hp-api.onrender.com/api
```

Run the app:

```bash
pnpm dev
```

Open [http://localhost:3001](http://localhost:3001).

## Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build for production
- `pnpm test` — Run tests (Vitest)
- `pnpm typecheck` — Run TypeScript type checking

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [TanStack Router](https://tanstack.com/router/latest) — Type-safe file-based routing
- [TanStack Query](https://tanstack.com/query/latest) — Data fetching and caching
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Zustand](https://zustand-demo.pmnd.rs/) — State management
- [Zod](https://zod.dev/) — Schema validation

---

# Evaluation Rubric

Do not share this section with candidates.

## Challenge Branches (in the candidate repo)

- **`main`** — Candidate-facing README with instructions
- **`challenge/standard`** — Version A: features stripped, bugs introduced
- **`challenge/advanced`** — Version B: search removed, bugs introduced, battle system to build

## Planted Bugs (Both Versions)

### Bug 1: "Show all characters" is broken

**File:** `src/routes/-components/HousePreferenceGateway.tsx`
**What's wrong:** `if (preferredHouse)` instead of `if (preferredHouse !== undefined)`
**Root cause:** The store uses a three-state design: `undefined` = not chosen, `null` = show all, `string` = specific house. `null` is falsy, so the gateway never opens when "Show all characters" is clicked.
**Correct fix:** `if (preferredHouse !== undefined)`

### Bug 2: Changing house shows stale characters

**File:** `src/routes/(characters)/-hooks/useCharacters.ts`
**What's wrong:** `queryKey: ["characters"]` instead of `queryKey: ["characters", preferredHouse]`
**Root cause:** React Query uses the query key as cache identity. Without `preferredHouse` in the key, switching houses returns cached data from the previous house. Amplified by `staleTime: Infinity`.
**Correct fix:** `queryKey: ["characters", preferredHouse]`

---

## Scoring Rubric

### Architecture & Pattern Consistency (30%)

| Level | Description |
|-------|-------------|
| **Strong** | Follows existing conventions (`-components/`, `-hooks/`, route groups). Reuses `InfoSection`, `Button`, `Spinner`, `cn()`. Clean separation of concerns. File naming matches existing patterns. |
| **Adequate** | Working structure but deviates from conventions (components in wrong location, duplicates existing ones). |
| **Weak** | Ignores existing patterns. Flat file structure. Mixed concerns. |

### React Query & Data Management (20%)

| Level | Description |
|-------|-------------|
| **Strong** | Uses `queryOptions` with route loaders for detail page. Correct queryKey including all dependencies. Fixes cache bug with clear explanation of React Query's cache identity model. |
| **Adequate** | Working queries but misses loader pattern or uses suboptimal keys. Fixes cache bug but can't fully explain why. |
| **Weak** | Fetches data in `useEffect`. Incorrect query keys. Does not understand caching. |

### TanStack Router Proficiency (15%)

| Level | Description |
|-------|-------------|
| **Strong** | `createFileRoute` with loader and context. `queryClient.ensureQueryData`. Type-safe `Link` components and route params. Proper search param validation with Zod. |
| **Adequate** | Working routes but missing loader integration or type safety. |
| **Weak** | Manual data fetching. No route-level loading. No search param validation. |

### TypeScript Quality (10%)

| Level | Description |
|-------|-------------|
| **Strong** | No `any`. Proper generics (`queryOptions<Character \| null>`). Uses existing type patterns (`Character`, `HouseType`). |
| **Adequate** | Types present but loose (inline types, missing nullability). |
| **Weak** | Missing types. Uses `any`. Type assertions where unnecessary. |

### Component Design & UI (10%)

| Level | Description |
|-------|-------------|
| **Strong** | Matches existing styling (amber palette, dark theme, card layout, spacing). Uses `cn()` utility. Handles loading/error/empty states. Proper accessibility (aria-labels). |
| **Adequate** | Functional but visually inconsistent with existing app. |
| **Weak** | Minimal UI effort. No error handling. No loading states. |

### Bug Debugging (10%)

| Level | Description |
|-------|-------------|
| **Strong** | Identifies both root causes. Minimal, correct fixes. Explains the underlying mechanisms (truthiness semantics, cache identity). |
| **Adequate** | Fixes bugs but over-engineers the solution or cannot fully explain the cause. |
| **Weak** | Cannot identify or fix one or both bugs. |

### Bonus Signals (5%)

| Signal | Notes |
|--------|-------|
| **Proactive testing** | Test infrastructure is set up (Vitest + Testing Library). Version A doesn't mention testing — candidates who proactively add tests show strong engineering instincts. |
| **Accessibility** | aria-labels for interactive elements, keyboard navigation, focus management. |
| **Clean git history** | Per-task commits with meaningful messages. |
| **Edge case handling** | Missing data (no patronus, no wand, no birth date), empty optional fields. |

### Version B: Testing Quality (replaces Bonus Signals — 5%)

| Level | Description |
|-------|-------------|
| **Strong** | Pure functions for scoring/battle logic with comprehensive edge case tests. Component tests for UI. Tests for missing character data (empty wand, no house, no patronus). |
| **Adequate** | Some tests but incomplete coverage or testing implementation details rather than behavior. |
| **Weak** | Minimal or no tests despite explicit requirement. |

---

## Version A — Expected Implementation Signals

### Character Detail Page (Task 1)
- Uses `createFileRoute("/(characters)/$characterId")` with loader
- Loader uses `queryClient.ensureQueryData(queryOptions<Character | null>({...}))`
- Discovers and reuses `InfoSection` compound component with `.Grid`, `.Item`, `.Divider`
- Uses `CharacterCard` component for the character image
- Uses `formatDate` utility for birth dates
- Handles null character with a "not found" message
- Uses lucide-react icons consistent with the app style

### Favorites System (Task 2)
- Extends existing Zustand store (not a new store)
- Uses `persist` middleware (already in place) — favorites survive page reload
- Creates `ToggleFavoriteButton` in `-components/` directory
- Critical: `e.preventDefault()` + `e.stopPropagation()` on the star button (it's inside a Link)
- Notices `"favorite"` is already in the `characterFilters` constant
- Adds favorite filter to the `filterKeyMap` in `useCharacters`
- Uses Star icon from lucide-react with fill state for visual feedback

## Version B — Expected Implementation Signals

### Battle System (Task 1)
- Creates pure functions for stat calculations (testable, no side effects)
- Organizes battle logic in `src/lib/battle/` or similar
- Creates route group `(battle)/` or similar following existing patterns
- Handles characters with missing data gracefully (default values, not crashes)
- Tests cover every stat rule + edge cases + battle resolution (ties, draws)
- UI uses existing styling patterns (amber colors, dark theme, rounded cards)
- Navigation added to Toolbar to access battle feature
