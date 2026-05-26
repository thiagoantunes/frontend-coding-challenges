import { Character } from "@lib/constants/characters";
import {
  calcMagicalPower,
  calcCourage,
  calcWisdom,
  calcCunning,
  calcLoyalty,
  calculateStats,
  totalPower,
} from "./stats";

const baseCharacter: Character = {
  id: "test",
};

const makeCharacter = (overrides: Partial<Character> = {}): Character => ({
  ...baseCharacter,
  ...overrides,
});

describe("calcMagicalPower", () => {
  it("gives wizard +40 and non-wizard +10", () => {
    expect(calcMagicalPower(makeCharacter({ wizard: true }))).toBeGreaterThanOrEqual(40);
    expect(calcMagicalPower(makeCharacter({ wizard: false }))).toBeGreaterThanOrEqual(10);
    expect(
      calcMagicalPower(makeCharacter({ wizard: true })) -
        calcMagicalPower(makeCharacter({ wizard: false }))
    ).toBe(30);
  });

  it("scores ancestry correctly", () => {
    const wizard = { wizard: true };
    const pureBlood = calcMagicalPower(makeCharacter({ ...wizard, ancestry: "pure-blood" }));
    const halfBlood = calcMagicalPower(makeCharacter({ ...wizard, ancestry: "half-blood" }));
    const muggleborn = calcMagicalPower(makeCharacter({ ...wizard, ancestry: "muggleborn" }));
    const unknown = calcMagicalPower(makeCharacter({ ...wizard, ancestry: "squib" }));
    expect(pureBlood).toBeGreaterThan(halfBlood);
    expect(halfBlood).toBeGreaterThan(muggleborn);
    expect(muggleborn).toBeGreaterThan(unknown);
  });

  it("adds +15 for having a patronus", () => {
    const base = makeCharacter({ wizard: true });
    const withPatronus = makeCharacter({ wizard: true, patronus: "stag" });
    expect(calcMagicalPower(withPatronus) - calcMagicalPower(base)).toBe(15);
  });

  it("adds +10 for having a wand, +5 more if length > 10", () => {
    const base = calcMagicalPower(makeCharacter({ wizard: true }));
    const withWand = calcMagicalPower(
      makeCharacter({ wizard: true, wand: { wood: "holly", core: "phoenix", length: 9 } })
    );
    const withLongWand = calcMagicalPower(
      makeCharacter({ wizard: true, wand: { wood: "holly", core: "phoenix", length: 11 } })
    );
    expect(withWand - base).toBe(10);
    expect(withLongWand - base).toBe(15);
  });

  it("does not exceed 100", () => {
    const maxCharacter = makeCharacter({
      wizard: true,
      ancestry: "pure-blood",
      patronus: "stag",
      wand: { wood: "elder", core: "phoenix", length: 15 },
    });
    expect(calcMagicalPower(maxCharacter)).toBeLessThanOrEqual(100);
  });

  it("handles missing fields gracefully", () => {
    expect(calcMagicalPower(makeCharacter())).toBeGreaterThanOrEqual(0);
  });
});

describe("calcCourage", () => {
  it("starts with base 30", () => {
    // No house, not staff, not alive → 30 + 5 (no house) = 35
    expect(calcCourage(makeCharacter())).toBe(35);
  });

  it("scores houses correctly", () => {
    const gryffindor = calcCourage(makeCharacter({ house: "Gryffindor" }));
    const hufflepuff = calcCourage(makeCharacter({ house: "Hufflepuff" }));
    const ravenclaw = calcCourage(makeCharacter({ house: "Ravenclaw" }));
    const slytherin = calcCourage(makeCharacter({ house: "Slytherin" }));
    expect(gryffindor).toBeGreaterThan(hufflepuff);
    expect(hufflepuff).toBeGreaterThan(ravenclaw);
    expect(ravenclaw).toBeGreaterThan(slytherin);
  });

  it("adds +15 for Hogwarts staff", () => {
    const base = calcCourage(makeCharacter());
    const staff = calcCourage(makeCharacter({ hogwartsStaff: true }));
    expect(staff - base).toBe(15);
  });

  it("adds +10 for being alive", () => {
    const base = calcCourage(makeCharacter());
    const alive = calcCourage(makeCharacter({ alive: true }));
    expect(alive - base).toBe(10);
  });
});

describe("calcWisdom", () => {
  it("starts with base 20", () => {
    // 20 + 5 (no house) = 25
    expect(calcWisdom(makeCharacter())).toBe(25);
  });

  it("adds +25 for Hogwarts staff", () => {
    const base = calcWisdom(makeCharacter());
    const staff = calcWisdom(makeCharacter({ hogwartsStaff: true }));
    expect(staff - base).toBe(25);
  });

  it("adds +20 for having a patronus", () => {
    const base = calcWisdom(makeCharacter());
    const withPatronus = calcWisdom(makeCharacter({ patronus: "otter" }));
    expect(withPatronus - base).toBe(20);
  });

  it("scores Ravenclaw highest", () => {
    const ravenclaw = calcWisdom(makeCharacter({ house: "Ravenclaw" }));
    const slytherin = calcWisdom(makeCharacter({ house: "Slytherin" }));
    const gryffindor = calcWisdom(makeCharacter({ house: "Gryffindor" }));
    expect(ravenclaw).toBeGreaterThan(slytherin);
    expect(slytherin).toBeGreaterThan(gryffindor);
  });

  it("adds +10 for phoenix wand core", () => {
    const base = calcWisdom(makeCharacter());
    const phoenix = calcWisdom(makeCharacter({ wand: { core: "phoenix feather" } }));
    expect(phoenix - base).toBe(10);
  });

  it("does not add phoenix bonus for non-phoenix core", () => {
    const base = calcWisdom(makeCharacter());
    const dragon = calcWisdom(makeCharacter({ wand: { core: "dragon heartstring" } }));
    expect(dragon).toBe(base);
  });
});

describe("calcCunning", () => {
  it("starts with base 20", () => {
    // 20 + 5 (no house) = 25
    expect(calcCunning(makeCharacter())).toBe(25);
  });

  it("scores Slytherin highest", () => {
    const slytherin = calcCunning(makeCharacter({ house: "Slytherin" }));
    const ravenclaw = calcCunning(makeCharacter({ house: "Ravenclaw" }));
    expect(slytherin).toBeGreaterThan(ravenclaw);
  });

  it("adds +5 per alias, capped at +25", () => {
    const noAliases = calcCunning(makeCharacter());
    const twoAliases = calcCunning(makeCharacter({ alternate_names: ["A", "B"] }));
    const sixAliases = calcCunning(
      makeCharacter({ alternate_names: ["A", "B", "C", "D", "E", "F"] })
    );
    expect(twoAliases - noAliases).toBe(10);
    expect(sixAliases - noAliases).toBe(25); // capped
  });

  it("adds +10 for pure-blood ancestry", () => {
    const base = calcCunning(makeCharacter());
    const pureBlood = calcCunning(makeCharacter({ ancestry: "pure-blood" }));
    expect(pureBlood - base).toBe(10);
  });
});

describe("calcLoyalty", () => {
  it("starts with base 25", () => {
    // 25 + 5 (no house) + 10 (other species) = 40
    expect(calcLoyalty(makeCharacter())).toBe(40);
  });

  it("scores Hufflepuff highest", () => {
    const hufflepuff = calcLoyalty(makeCharacter({ house: "Hufflepuff" }));
    const gryffindor = calcLoyalty(makeCharacter({ house: "Gryffindor" }));
    expect(hufflepuff).toBeGreaterThan(gryffindor);
  });

  it("adds +20 for being alive", () => {
    const base = calcLoyalty(makeCharacter());
    const alive = calcLoyalty(makeCharacter({ alive: true }));
    expect(alive - base).toBe(20);
  });

  it("scores species correctly", () => {
    const human = calcLoyalty(makeCharacter({ species: "human" }));
    const halfGiant = calcLoyalty(makeCharacter({ species: "half-giant" }));
    const werewolf = calcLoyalty(makeCharacter({ species: "werewolf" }));
    const ghost = calcLoyalty(makeCharacter({ species: "ghost" }));
    const other = calcLoyalty(makeCharacter({ species: "house-elf" }));
    expect(halfGiant).toBeGreaterThan(werewolf);
    expect(werewolf).toBeGreaterThan(human);
    expect(human).toBeGreaterThan(ghost);
    expect(other).toBe(human); // both +10
  });

  it("adds +10 for being a wizard", () => {
    const base = calcLoyalty(makeCharacter());
    const wizard = calcLoyalty(makeCharacter({ wizard: true }));
    expect(wizard - base).toBe(10);
  });

  it("does not exceed 100", () => {
    const maxCharacter = makeCharacter({
      house: "Hufflepuff",
      alive: true,
      species: "half-giant",
      wizard: true,
    });
    expect(calcLoyalty(maxCharacter)).toBeLessThanOrEqual(100);
  });
});

describe("calculateStats", () => {
  it("returns all five stats", () => {
    const stats = calculateStats(makeCharacter());
    expect(stats).toHaveProperty("magicalPower");
    expect(stats).toHaveProperty("courage");
    expect(stats).toHaveProperty("wisdom");
    expect(stats).toHaveProperty("cunning");
    expect(stats).toHaveProperty("loyalty");
  });

  it("all stats are between 0 and 100", () => {
    const stats = calculateStats(
      makeCharacter({
        wizard: true,
        house: "Gryffindor",
        ancestry: "pure-blood",
        patronus: "stag",
        wand: { wood: "elder", core: "phoenix feather", length: 15 },
        hogwartsStaff: true,
        alive: true,
        species: "half-giant",
        alternate_names: ["A", "B", "C", "D", "E", "F"],
      })
    );
    for (const value of Object.values(stats)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
  });

  it("handles a completely empty character", () => {
    const stats = calculateStats({ id: "empty" });
    for (const value of Object.values(stats)) {
      expect(value).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("totalPower", () => {
  it("sums all stats", () => {
    const stats = {
      magicalPower: 10,
      courage: 20,
      wisdom: 30,
      cunning: 40,
      loyalty: 50,
    };
    expect(totalPower(stats)).toBe(150);
  });
});
