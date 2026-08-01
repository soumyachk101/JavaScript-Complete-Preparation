/* =============================================================
   14-Error-Handling / 07-defensive-code / Q14
   ============================================================= */

// ---- QUESTION ----
// `Math.max(...[])` does not throw, so what is wrong with calling it on an
// empty array, and why is that worse than an obvious crash?

// ---- EXPLANATION ----
// `Math.max()` called with no arguments at all returns `-Infinity` by
// definition, so spreading an empty array into it silently gives you
// `-Infinity` back instead of failing.
// That is worse than a crash: `-Infinity` looks like a real number and will
// happily flow through comparisons and calculations, quietly corrupting
// results far from where the empty array actually came from.
// The trap: this is the opposite failure mode from Q13's reduce - here
// nothing throws at all, so a length check before calling is the only
// defence.

// ---- CODE ----
function highestScore(scores) {
  if (scores.length === 0) {
    throw new Error("highestScore: scores must not be empty");
  }
  return Math.max(...scores);
}

console.log("highest:", highestScore([88, 95, 72]));

const unguardedResult = Math.max(...[]);
console.log("unguarded Math.max on empty array:", unguardedResult);
console.log("looks like a number?", typeof unguardedResult === "number");

try {
  highestScore([]);
} catch (error) {
  console.log("guarded and rejected clearly:", error.message);
}

// ---- OUTPUT ----
// highest: 95
// unguarded Math.max on empty array: -Infinity
// looks like a number? true
// guarded and rejected clearly: highestScore: scores must not be empty

// ---- ANSWER ----
// Math.max(...[]) silently returns -Infinity instead of throwing, so check
// array.length === 0 explicitly before relying on it.
