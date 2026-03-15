const { add, subtract, multiply, divide, factorial, fibonacci, isPrime, clamp } = require("../src/math");

describe("math", () => {
  describe("add", () => {
    it("adds two positive numbers", () => {
      expect(add(2, 3)).toBe(5);
    });

    it("adds negative numbers", () => {
      expect(add(-1, -2)).toBe(-3);
    });

    it("adds zero", () => {
      expect(add(0, 5)).toBe(5);
    });

    it("adds decimals", () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe("subtract", () => {
    it("subtracts two numbers", () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it("returns negative result", () => {
      expect(subtract(3, 5)).toBe(-2);
    });

    it("subtracts zero", () => {
      expect(subtract(5, 0)).toBe(5);
    });
  });

  describe("multiply", () => {
    it("multiplies two numbers", () => {
      expect(multiply(3, 4)).toBe(12);
    });

    it("multiplies by zero", () => {
      expect(multiply(5, 0)).toBe(0);
    });

    it("multiplies negative numbers", () => {
      expect(multiply(-3, -4)).toBe(12);
    });

    it("multiplies mixed signs", () => {
      expect(multiply(-3, 4)).toBe(-12);
    });
  });

  describe("divide", () => {
    it("divides two numbers", () => {
      expect(divide(10, 2)).toBe(5);
    });

    it("returns decimal result", () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    it("throws on division by zero", () => {
      expect(() => divide(5, 0)).toThrow("Division by zero");
    });

    it("divides negative numbers", () => {
      expect(divide(-10, 2)).toBe(-5);
    });
  });

  describe("factorial", () => {
    it("returns 1 for 0", () => {
      expect(factorial(0)).toBe(1);
    });

    it("returns 1 for 1", () => {
      expect(factorial(1)).toBe(1);
    });

    it("calculates factorial of 5", () => {
      expect(factorial(5)).toBe(120);
    });

    it("calculates factorial of 10", () => {
      expect(factorial(10)).toBe(3628800);
    });

    it("throws for negative numbers", () => {
      expect(() => factorial(-1)).toThrow("Input must be a non-negative integer");
    });

    it("throws for non-integers", () => {
      expect(() => factorial(2.5)).toThrow("Input must be a non-negative integer");
    });
  });

  describe("fibonacci", () => {
    it("returns 0 for n=0", () => {
      expect(fibonacci(0)).toBe(0);
    });

    it("returns 1 for n=1", () => {
      expect(fibonacci(1)).toBe(1);
    });

    it("returns correct value for n=10", () => {
      expect(fibonacci(10)).toBe(55);
    });

    it("returns correct value for n=2", () => {
      expect(fibonacci(2)).toBe(1);
    });

    it("throws for negative numbers", () => {
      expect(() => fibonacci(-1)).toThrow("Input must be a non-negative integer");
    });

    it("throws for non-integers", () => {
      expect(() => fibonacci(2.5)).toThrow("Input must be a non-negative integer");
    });
  });

  describe("isPrime", () => {
    it("returns false for 0", () => {
      expect(isPrime(0)).toBe(false);
    });

    it("returns false for 1", () => {
      expect(isPrime(1)).toBe(false);
    });

    it("returns true for 2", () => {
      expect(isPrime(2)).toBe(true);
    });

    it("returns true for 3", () => {
      expect(isPrime(3)).toBe(true);
    });

    it("returns false for 4", () => {
      expect(isPrime(4)).toBe(false);
    });

    it("returns true for large prime", () => {
      expect(isPrime(97)).toBe(true);
    });

    it("returns false for negative numbers", () => {
      expect(isPrime(-5)).toBe(false);
    });

    it("returns false for non-integers", () => {
      expect(isPrime(2.5)).toBe(false);
    });

    it("returns false for even composite", () => {
      expect(isPrime(100)).toBe(false);
    });

    it("returns false for odd composite", () => {
      expect(isPrime(9)).toBe(false);
    });
  });

  describe("clamp", () => {
    it("returns value when in range", () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it("clamps to min", () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it("clamps to max", () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it("returns min when equal to min", () => {
      expect(clamp(0, 0, 10)).toBe(0);
    });

    it("returns max when equal to max", () => {
      expect(clamp(10, 0, 10)).toBe(10);
    });
  });
});
