/* =============================================================
   02-DataTypes / 02-numbers / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Math.round, Math.floor, Math.ceil and
// Math.trunc?

// ---- EXPLANATION ----
// round goes to the nearest integer (.5 always goes UP, even for negatives).
// floor always goes down toward minus infinity.
// ceil always goes up toward plus infinity.
// trunc just drops the decimal part.
// floor and trunc look identical for positive numbers and differ for negative
// ones - that is the trap.

// ---- CODE ----
const testNumbers = [4.7, 4.2, -4.7, -4.2, 4.5, -4.5];

for (const currentNumber of testNumbers) {
  console.log(
    String(currentNumber).padStart(5),
    "round:", String(Math.round(currentNumber)).padStart(3),
    "floor:", String(Math.floor(currentNumber)).padStart(3),
    "ceil:", String(Math.ceil(currentNumber)).padStart(3),
    "trunc:", String(Math.trunc(currentNumber)).padStart(3)
  );
}

// ---- OUTPUT ----
//   4.7 round:   5 floor:   4 ceil:   5 trunc:   4
//   4.2 round:   4 floor:   4 ceil:   5 trunc:   4
//  -4.7 round:  -5 floor:  -5 ceil:  -4 trunc:  -4
//  -4.2 round:  -4 floor:  -5 ceil:  -4 trunc:  -4
//   4.5 round:   5 floor:   4 ceil:   5 trunc:   4
//  -4.5 round:  -4 floor:  -5 ceil:  -4 trunc:  -4

// ---- ANSWER ----
// round = nearest (.5 goes up), floor = down, ceil = up, trunc = chop the
// decimal; floor and trunc differ on negatives.
