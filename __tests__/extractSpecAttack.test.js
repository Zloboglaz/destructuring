import extractSpecial from "../src/extractSpecAttack";

describe("extractSpecial", () => {
  const characterWithAllDescriptions = {
    special: [
      {
        id: 8,
        name: "Двойной выстрел",
        icon: "http://...",
        description: "Двойной выстрел наносит двойной урон",
      },
    ],
  };

  const characterWithMissingDescription = {
    special: [
      {
        id: 9,
        name: "Нокаутирующий удар",
        icon: "http://...",
        // description отсутствует
      },
    ],
  };

  const characterWithMultiple = {
    special: [
      {
        id: 8,
        name: "Двойной выстрел",
        icon: "http://...",
        description: "Двойной выстрел наносит двойной урон",
      },
      {
        id: 9,
        name: "Нокаутирующий удар",
        icon: "http://...",
        // description отсутствует
      },
    ],
  };

  test("should extract fields with description", () => {
    const result = extractSpecial(characterWithAllDescriptions);
    expect(result).toEqual([
      {
        id: 8,
        name: "Двойной выстрел",
        icon: "http://...",
        description: "Двойной выстрел наносит двойной урон",
      },
    ]);
  });

  test("should replace missing description with default", () => {
    const result = extractSpecial(characterWithMissingDescription);
    expect(result).toEqual([
      {
        id: 9,
        name: "Нокаутирующий удар",
        icon: "http://...",
        description: "Описание недоступно",
      },
    ]);
  });

  test("should handle mixed cases", () => {
    const result = extractSpecial(characterWithMultiple);
    expect(result).toEqual([
      {
        id: 8,
        name: "Двойной выстрел",
        icon: "http://...",
        description: "Двойной выстрел наносит двойной урон",
      },
      {
        id: 9,
        name: "Нокаутирующий удар",
        icon: "http://...",
        description: "Описание недоступно",
      },
    ]);
  });

  test("should return empty array if special is empty array", () => {
    const result = extractSpecial({ special: [] });
    expect(result).toEqual([]);
  });

  test("should return empty array if special is missing", () => {
    const result = extractSpecial({});
    expect(result).toEqual([]);
  });

  test("should return empty array if special is not an array (e.g., null)", () => {
    const result = extractSpecial({ special: null });
    expect(result).toEqual([]);
  });

  test("should handle undefined argument gracefully", () => {
    const result = extractSpecial(undefined);
    expect(result).toEqual([]);
  });
});
