/* =============================================================
   05-Loops / 03-do-while-loop / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you roll a dice repeatedly until a target face appears, while keeping
// the output reproducible?

// ---- EXPLANATION ----
// Math.random() would make the output different on every run, which is useless
// in teaching notes and in tests.
// Instead a seeded generator is used: the same starting seed always produces
// the same stream of numbers, so the program is deterministic.
// do-while fits because at least one roll must happen before it can be compared
// against the target, and a maximum roll count keeps the loop safe.

// ---- CODE ----
const targetFace = 6;
const maximumRolls = 20;

let randomSeed = 12345;

function rollSeededDice() {
  // Small linear congruential generator - deterministic, no Math.random().
  // The numbers stay well inside the safe integer range, so every run matches.
  randomSeed = (randomSeed * 16807) % 2147483647;
  return (randomSeed % 6) + 1;
}

let rollNumber = 0;
let rolledFace;

do {
  rollNumber++;
  rolledFace = rollSeededDice();
  console.log("roll", rollNumber, "gave face", rolledFace);
} while (rolledFace !== targetFace && rollNumber < maximumRolls);

if (rolledFace === targetFace) {
  console.log("target", targetFace, "appeared on roll", rollNumber);
} else {
  console.log("target never appeared within", maximumRolls, "rolls");
}

// ---- OUTPUT ----
// roll 1 gave face 4
// roll 2 gave face 1
// roll 3 gave face 1
// roll 4 gave face 3
// roll 5 gave face 6
// target 6 appeared on roll 5

// ---- ANSWER ----
// Roll inside the do block using a seeded generator and loop while the face is
// not the target and the roll limit has not been reached.
