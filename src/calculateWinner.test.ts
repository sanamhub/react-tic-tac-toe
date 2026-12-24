import { describe, expect, it } from "vitest";
import { calculateWinner, type Squares } from "./calculateWinner";

const board = (cells: string) =>
  [...cells].map((c) => (c === "." ? null : c)) as Squares;

describe("calculateWinner", () => {
  it.each(["XXX......", "...XXX...", "X..X..X..", "..X.X.X..", "X...X...X"])(
    "finds the winner on %s",
    (cells) => {
      expect(calculateWinner(board(cells))).toBe("X");
    }
  );

  it("returns nothing for an open or drawn board", () => {
    expect(calculateWinner(board("........."))).toBeNull();
    expect(calculateWinner(board("XOXXOOOXX"))).toBeNull();
  });
});
