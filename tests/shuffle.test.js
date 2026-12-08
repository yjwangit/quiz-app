import { describe, it, expect } from "vitest";
import { shuffle } from "../src/core/shuffle.js";

describe("shuffle", () => {
  it("returns a new array with the same items", () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffle(input);
    expect(out).not.toBe(input);
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
  });

  it("does not modify the input", () => {
    const input = [1, 2, 3];
    shuffle(input);
    expect(input).toEqual([1, 2, 3]);
  });

  it("is deterministic when a random function is injected", () => {
    const always0 = () => 0;
    expect(shuffle([1, 2, 3], always0)).toEqual(shuffle([1, 2, 3], always0));
  });

  it("handles empty and single-item arrays", () => {
    expect(shuffle([])).toEqual([]);
    expect(shuffle([7])).toEqual([7]);
  });
});
