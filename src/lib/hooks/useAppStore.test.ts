import { useAppStore } from "./useAppStore";

describe("useAppStore", () => {
  beforeEach(() => {
    useAppStore.setState({
      preferredHouse: undefined,
      favoriteCharactersIds: [],
    });
  });

  describe("setPreferredHouse", () => {
    it("sets a specific house", () => {
      useAppStore.getState().setPreferredHouse("Gryffindor");
      expect(useAppStore.getState().preferredHouse).toBe("Gryffindor");
    });

    it("sets null to show all characters", () => {
      useAppStore.getState().setPreferredHouse(null);
      expect(useAppStore.getState().preferredHouse).toBeNull();
    });

    it("sets undefined to trigger house selection", () => {
      useAppStore.getState().setPreferredHouse("Slytherin");
      useAppStore.getState().setPreferredHouse(undefined);
      expect(useAppStore.getState().preferredHouse).toBeUndefined();
    });
  });

  describe("toggleFavoriteCharacter", () => {
    it("adds a character to favorites", () => {
      useAppStore.getState().toggleFavoriteCharacter("1");
      expect(useAppStore.getState().favoriteCharactersIds).toEqual(["1"]);
    });

    it("removes a character from favorites when toggled again", () => {
      useAppStore.getState().toggleFavoriteCharacter("1");
      useAppStore.getState().toggleFavoriteCharacter("1");
      expect(useAppStore.getState().favoriteCharactersIds).toEqual([]);
    });

    it("manages multiple favorites", () => {
      useAppStore.getState().toggleFavoriteCharacter("1");
      useAppStore.getState().toggleFavoriteCharacter("2");
      useAppStore.getState().toggleFavoriteCharacter("3");
      expect(useAppStore.getState().favoriteCharactersIds).toEqual(["1", "2", "3"]);

      useAppStore.getState().toggleFavoriteCharacter("2");
      expect(useAppStore.getState().favoriteCharactersIds).toEqual(["1", "3"]);
    });
  });
});
