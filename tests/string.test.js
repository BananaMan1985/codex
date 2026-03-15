const { capitalize, camelCase, snakeCase, truncate, isPalindrome, countWords } = require("../src/string");

describe("string", () => {
  describe("capitalize", () => {
    it("capitalizes first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
    });

    it("handles empty string", () => {
      expect(capitalize("")).toBe("");
    });

    it("handles already capitalized", () => {
      expect(capitalize("Hello")).toBe("Hello");
    });

    it("only capitalizes first letter", () => {
      expect(capitalize("hello world")).toBe("Hello world");
    });

    it("throws for non-string input", () => {
      expect(() => capitalize(123)).toThrow(TypeError);
    });
  });

  describe("camelCase", () => {
    it("converts space-separated words", () => {
      expect(camelCase("hello world")).toBe("helloWorld");
    });

    it("converts hyphenated words", () => {
      expect(camelCase("my-variable-name")).toBe("myVariableName");
    });

    it("converts underscored words", () => {
      expect(camelCase("my_variable_name")).toBe("myVariableName");
    });

    it("handles single word", () => {
      expect(camelCase("hello")).toBe("hello");
    });

    it("lowercases first character if uppercase", () => {
      expect(camelCase("Hello")).toBe("hello");
    });

    it("throws for non-string input", () => {
      expect(() => camelCase(123)).toThrow(TypeError);
    });
  });

  describe("snakeCase", () => {
    it("converts camelCase", () => {
      expect(snakeCase("helloWorld")).toBe("hello_world");
    });

    it("converts space-separated words", () => {
      expect(snakeCase("hello world")).toBe("hello_world");
    });

    it("converts hyphenated words", () => {
      expect(snakeCase("hello-world")).toBe("hello_world");
    });

    it("handles single word", () => {
      expect(snakeCase("hello")).toBe("hello");
    });

    it("throws for non-string input", () => {
      expect(() => snakeCase(null)).toThrow(TypeError);
    });
  });

  describe("truncate", () => {
    it("returns string if shorter than max", () => {
      expect(truncate("hello", 10)).toBe("hello");
    });

    it("truncates with default suffix", () => {
      expect(truncate("hello world", 8)).toBe("hello...");
    });

    it("truncates with custom suffix", () => {
      expect(truncate("hello world", 8, "…")).toBe("hello w…");
    });

    it("handles exact length", () => {
      expect(truncate("hello", 5)).toBe("hello");
    });

    it("throws for non-string input", () => {
      expect(() => truncate(123, 5)).toThrow(TypeError);
    });
  });

  describe("isPalindrome", () => {
    it("detects simple palindrome", () => {
      expect(isPalindrome("racecar")).toBe(true);
    });

    it("detects non-palindrome", () => {
      expect(isPalindrome("hello")).toBe(false);
    });

    it("ignores case", () => {
      expect(isPalindrome("Racecar")).toBe(true);
    });

    it("ignores spaces and punctuation", () => {
      expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
    });

    it("handles empty string", () => {
      expect(isPalindrome("")).toBe(true);
    });

    it("handles single character", () => {
      expect(isPalindrome("a")).toBe(true);
    });

    it("throws for non-string input", () => {
      expect(() => isPalindrome(123)).toThrow(TypeError);
    });
  });

  describe("countWords", () => {
    it("counts words in a sentence", () => {
      expect(countWords("hello world")).toBe(2);
    });

    it("handles multiple spaces", () => {
      expect(countWords("hello   world")).toBe(2);
    });

    it("handles empty string", () => {
      expect(countWords("")).toBe(0);
    });

    it("handles whitespace only", () => {
      expect(countWords("   ")).toBe(0);
    });

    it("counts single word", () => {
      expect(countWords("hello")).toBe(1);
    });

    it("throws for non-string input", () => {
      expect(() => countWords(42)).toThrow(TypeError);
    });
  });
});
