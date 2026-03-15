const { chunk, flatten, unique, intersection, difference, groupBy, zip } = require("../src/array");

describe("array", () => {
  describe("chunk", () => {
    it("splits array into chunks", () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });

    it("handles exact divisions", () => {
      expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
    });

    it("handles chunk size larger than array", () => {
      expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    });

    it("handles empty array", () => {
      expect(chunk([], 3)).toEqual([]);
    });

    it("handles chunk size of 1", () => {
      expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
    });

    it("throws for non-array input", () => {
      expect(() => chunk("hello", 2)).toThrow(TypeError);
    });

    it("throws for invalid size", () => {
      expect(() => chunk([1, 2], 0)).toThrow("Size must be a positive integer");
    });

    it("throws for non-integer size", () => {
      expect(() => chunk([1, 2], 1.5)).toThrow("Size must be a positive integer");
    });
  });

  describe("flatten", () => {
    it("flattens nested arrays", () => {
      expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);
    });

    it("flattens to specified depth", () => {
      expect(flatten([1, [2, [3, [4]]]], 1)).toEqual([1, 2, [3, [4]]]);
    });

    it("handles already flat array", () => {
      expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
    });

    it("handles empty array", () => {
      expect(flatten([])).toEqual([]);
    });

    it("throws for non-array input", () => {
      expect(() => flatten("hello")).toThrow(TypeError);
    });
  });

  describe("unique", () => {
    it("removes duplicates", () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });

    it("handles strings", () => {
      expect(unique(["a", "b", "a"])).toEqual(["a", "b"]);
    });

    it("handles empty array", () => {
      expect(unique([])).toEqual([]);
    });

    it("handles no duplicates", () => {
      expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
    });

    it("throws for non-array input", () => {
      expect(() => unique("abc")).toThrow(TypeError);
    });
  });

  describe("intersection", () => {
    it("finds common elements", () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });

    it("handles no common elements", () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });

    it("handles empty arrays", () => {
      expect(intersection([], [1, 2])).toEqual([]);
    });

    it("handles duplicates in first array", () => {
      expect(intersection([1, 1, 2], [1, 2])).toEqual([1, 2]);
    });

    it("throws for non-array inputs", () => {
      expect(() => intersection("abc", [1])).toThrow(TypeError);
    });
  });

  describe("difference", () => {
    it("finds elements in first but not second", () => {
      expect(difference([1, 2, 3], [2, 3, 4])).toEqual([1]);
    });

    it("returns all when no overlap", () => {
      expect(difference([1, 2], [3, 4])).toEqual([1, 2]);
    });

    it("returns empty when all overlap", () => {
      expect(difference([1, 2], [1, 2, 3])).toEqual([]);
    });

    it("handles empty first array", () => {
      expect(difference([], [1, 2])).toEqual([]);
    });

    it("throws for non-array inputs", () => {
      expect(() => difference(null, [1])).toThrow(TypeError);
    });
  });

  describe("groupBy", () => {
    it("groups by key function", () => {
      const result = groupBy([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? "even" : "odd"));
      expect(result).toEqual({ odd: [1, 3, 5], even: [2, 4] });
    });

    it("handles empty array", () => {
      expect(groupBy([], (n) => n)).toEqual({});
    });

    it("groups objects by property", () => {
      const items = [
        { name: "a", type: "x" },
        { name: "b", type: "y" },
        { name: "c", type: "x" },
      ];
      const result = groupBy(items, (item) => item.type);
      expect(result).toEqual({
        x: [{ name: "a", type: "x" }, { name: "c", type: "x" }],
        y: [{ name: "b", type: "y" }],
      });
    });

    it("throws for non-array input", () => {
      expect(() => groupBy("abc", (x) => x)).toThrow(TypeError);
    });

    it("throws for non-function key", () => {
      expect(() => groupBy([1, 2], "key")).toThrow(TypeError);
    });
  });

  describe("zip", () => {
    it("zips two arrays", () => {
      expect(zip([1, 2, 3], ["a", "b", "c"])).toEqual([[1, "a"], [2, "b"], [3, "c"]]);
    });

    it("handles unequal lengths", () => {
      expect(zip([1, 2], ["a", "b", "c"])).toEqual([[1, "a"], [2, "b"], [undefined, "c"]]);
    });

    it("handles empty input", () => {
      expect(zip()).toEqual([]);
    });

    it("zips three arrays", () => {
      expect(zip([1], ["a"], [true])).toEqual([[1, "a", true]]);
    });
  });
});
