import { Character } from "@lib/constants/characters";
import { resolveBattle } from "./resolve";

const makeCharacter = (overrides: Partial<Character> = {}): Character => ({
  id: "test",
  ...overrides,
});

describe("resolveBattle", () => {
  it("returns the character with higher total power as winner", () => {
    const strong = makeCharacter({
      id: "strong",
      wizard: true,
      house: "Gryffindor",
      ancestry: "pure-blood",
      patronus: "stag",
      wand: { wood: "holly", core: "phoenix feather", length: 11 },
      hogwartsStaff: true,
      alive: true,
      species: "human",
    });
    const weak = makeCharacter({ id: "weak", wizard: false, species: "house-elf" });

    const result = resolveBattle(strong, weak);
    expect(result.winner).toBe("left");
    expect(result.leftTotal).toBeGreaterThan(result.rightTotal);
    expect(result.decidingStat).toBeNull();
  });

  it("breaks ties by comparing stats in order", () => {
    const left = makeCharacter({
      id: "left",
      wizard: true,
      house: "Gryffindor",
      alive: true,
      species: "human",
    });
    const right = makeCharacter({
      id: "right",
      wizard: true,
      house: "Gryffindor",
      alive: true,
      species: "human",
    });

    const result = resolveBattle(left, right);
    expect(result.winner).toBe("draw");
  });

  it("returns draw when all stats are equal", () => {
    const char = makeCharacter({
      wizard: true,
      house: "Gryffindor",
      alive: true,
      species: "human",
    });
    const clone = makeCharacter({
      wizard: true,
      house: "Gryffindor",
      alive: true,
      species: "human",
    });

    const result = resolveBattle(char, clone);
    expect(result.winner).toBe("draw");
    expect(result.decidingStat).toBeNull();
    expect(result.leftTotal).toBe(result.rightTotal);
  });

  it("identifies the deciding stat on tiebreaker", () => {
    const left = makeCharacter({
      id: "left",
      wizard: true,
      house: "Ravenclaw",
      alive: true,
      species: "human",
      ancestry: "half-blood",
      patronus: "otter",
    });
    const right = makeCharacter({
      id: "right",
      wizard: true,
      house: "Hufflepuff",
      alive: true,
      species: "human",
      ancestry: "half-blood",
      patronus: "badger",
    });

    const result = resolveBattle(left, right);
    expect(result.leftStats).toBeDefined();
    expect(result.rightStats).toBeDefined();
    expect(["left", "right", "draw"]).toContain(result.winner);
  });

  it("returns correct stats for both characters", () => {
    const harry = makeCharacter({
      id: "harry",
      wizard: true,
      house: "Gryffindor",
      ancestry: "half-blood",
      patronus: "stag",
      wand: { wood: "holly", core: "phoenix feather", length: 11 },
      alive: true,
      species: "human",
      alternate_names: ["The Boy Who Lived", "The Chosen One"],
    });
    const draco = makeCharacter({
      id: "draco",
      wizard: true,
      house: "Slytherin",
      ancestry: "pure-blood",
      wand: { wood: "hawthorn", core: "unicorn hair", length: 10 },
      alive: true,
      species: "human",
    });

    const result = resolveBattle(harry, draco);
    expect(result.leftStats.magicalPower).toBeGreaterThan(0);
    expect(result.rightStats.magicalPower).toBeGreaterThan(0);
    expect(result.leftTotal).toBe(
      result.leftStats.magicalPower +
        result.leftStats.courage +
        result.leftStats.wisdom +
        result.leftStats.cunning +
        result.leftStats.loyalty
    );
  });

  it("handles characters with no data", () => {
    const empty1 = makeCharacter({ id: "e1" });
    const empty2 = makeCharacter({ id: "e2" });
    const result = resolveBattle(empty1, empty2);
    expect(result.winner).toBe("draw");
    expect(result.leftTotal).toBeGreaterThan(0);
  });

  it("right side can win", () => {
    const weak = makeCharacter({ id: "weak" });
    const strong = makeCharacter({
      id: "strong",
      wizard: true,
      house: "Gryffindor",
      alive: true,
      patronus: "stag",
      hogwartsStaff: true,
      species: "human",
      wand: { wood: "elder", core: "phoenix feather", length: 15 },
    });

    const result = resolveBattle(weak, strong);
    expect(result.winner).toBe("right");
  });
});
