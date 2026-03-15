const { isEmail, isURL, isStrongPassword, isInRange, isEmpty } = require("../src/validator");

describe("validator", () => {
  describe("isEmail", () => {
    it("validates correct email", () => {
      expect(isEmail("user@example.com")).toBe(true);
    });

    it("validates email with subdomain", () => {
      expect(isEmail("user@mail.example.com")).toBe(true);
    });

    it("rejects email without @", () => {
      expect(isEmail("userexample.com")).toBe(false);
    });

    it("rejects email without domain", () => {
      expect(isEmail("user@")).toBe(false);
    });

    it("rejects email with spaces", () => {
      expect(isEmail("user @example.com")).toBe(false);
    });

    it("rejects non-string input", () => {
      expect(isEmail(123)).toBe(false);
    });

    it("rejects null", () => {
      expect(isEmail(null)).toBe(false);
    });
  });

  describe("isURL", () => {
    it("validates http URL", () => {
      expect(isURL("http://example.com")).toBe(true);
    });

    it("validates https URL", () => {
      expect(isURL("https://example.com")).toBe(true);
    });

    it("validates URL with path", () => {
      expect(isURL("https://example.com/path/to/page")).toBe(true);
    });

    it("rejects ftp URL", () => {
      expect(isURL("ftp://example.com")).toBe(false);
    });

    it("rejects invalid URL", () => {
      expect(isURL("not-a-url")).toBe(false);
    });

    it("rejects non-string input", () => {
      expect(isURL(123)).toBe(false);
    });
  });

  describe("isStrongPassword", () => {
    it("validates strong password", () => {
      expect(isStrongPassword("MyP@ssw0rd")).toBe(true);
    });

    it("rejects short password", () => {
      expect(isStrongPassword("Ab1!")).toBe(false);
    });

    it("rejects without uppercase", () => {
      expect(isStrongPassword("myp@ssw0rd")).toBe(false);
    });

    it("rejects without lowercase", () => {
      expect(isStrongPassword("MYP@SSW0RD")).toBe(false);
    });

    it("rejects without digit", () => {
      expect(isStrongPassword("MyP@ssword")).toBe(false);
    });

    it("rejects without special char", () => {
      expect(isStrongPassword("MyPassw0rd")).toBe(false);
    });

    it("rejects non-string input", () => {
      expect(isStrongPassword(12345678)).toBe(false);
    });
  });

  describe("isInRange", () => {
    it("returns true for value in range", () => {
      expect(isInRange(5, 0, 10)).toBe(true);
    });

    it("returns true for value at min", () => {
      expect(isInRange(0, 0, 10)).toBe(true);
    });

    it("returns true for value at max", () => {
      expect(isInRange(10, 0, 10)).toBe(true);
    });

    it("returns false for value below range", () => {
      expect(isInRange(-1, 0, 10)).toBe(false);
    });

    it("returns false for value above range", () => {
      expect(isInRange(11, 0, 10)).toBe(false);
    });

    it("returns false for NaN", () => {
      expect(isInRange(NaN, 0, 10)).toBe(false);
    });

    it("returns false for non-number", () => {
      expect(isInRange("5", 0, 10)).toBe(false);
    });
  });

  describe("isEmpty", () => {
    it("returns true for null", () => {
      expect(isEmpty(null)).toBe(true);
    });

    it("returns true for undefined", () => {
      expect(isEmpty(undefined)).toBe(true);
    });

    it("returns true for empty string", () => {
      expect(isEmpty("")).toBe(true);
    });

    it("returns false for non-empty string", () => {
      expect(isEmpty("hello")).toBe(false);
    });

    it("returns true for empty array", () => {
      expect(isEmpty([])).toBe(true);
    });

    it("returns false for non-empty array", () => {
      expect(isEmpty([1])).toBe(false);
    });

    it("returns true for empty object", () => {
      expect(isEmpty({})).toBe(true);
    });

    it("returns false for non-empty object", () => {
      expect(isEmpty({ a: 1 })).toBe(false);
    });

    it("returns false for number", () => {
      expect(isEmpty(0)).toBe(false);
    });

    it("returns false for boolean", () => {
      expect(isEmpty(false)).toBe(false);
    });
  });
});
