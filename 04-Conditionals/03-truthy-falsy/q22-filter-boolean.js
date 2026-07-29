/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q22
   ============================================================= */

// ---- QUESTION ----
// How does `array.filter(Boolean)` remove falsy items from an array, and what
// valid data can it accidentally delete?

// ---- EXPLANATION ----
// filter() passes every item to the callback and keeps it if the result is truthy.
// Boolean is itself a function, so writing filter(Boolean) removes all falsy items.
// Very short and elegant - but dangerous.
// 0, "" and false are all falsy too, so valid data can be silently deleted.
// If you only want to remove null/undefined, write an explicit filter.

// ---- CODE ----
const rawNames = ["Soumya", "", null, "Riya", undefined, "Arjun", false, NaN];
const cleanNames = rawNames.filter(Boolean);

console.log("rawNames length =", rawNames.length);
console.log("cleanNames =", cleanNames);

const scores = [10, 0, 25, null, 0, 40, undefined];
const filteredScores = scores.filter(Boolean);
console.log("scores =", scores);
console.log("scores.filter(Boolean) =", filteredScores, "(BUG: the valid 0s were lost)");

const safeScores = scores.filter((currentScore) => currentScore !== null && currentScore !== undefined);
console.log("Correct way -> safeScores =", safeScores);

const safeScoresShort = scores.filter((currentScore) => currentScore != null);
console.log("Shorter version (!= null) =", safeScoresShort);

// ---- OUTPUT ----
// rawNames length = 8
// cleanNames = [ 'Soumya', 'Riya', 'Arjun' ]
// scores = [ 10, 0, 25, null, 0, 40, undefined ]
// scores.filter(Boolean) = [ 10, 25, 40 ] (BUG: the valid 0s were lost)
// Correct way -> safeScores = [ 10, 0, 25, 0, 40 ]
// Shorter version (!= null) = [ 10, 0, 25, 0, 40 ]

// ---- ANSWER ----
// filter(Boolean) removes every falsy item (0, "", false, null, undefined, NaN).
// If you only want to remove null/undefined, write filter(v => v != null).
