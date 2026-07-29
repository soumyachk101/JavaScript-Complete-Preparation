/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q22
   ============================================================= */

// ---- QUESTION ----
// How does `array.filter(Boolean)` remove falsy items from an array, and what
// valid data can it accidentally delete?

// ---- BEKKHA (Bangla) ----
// filter() protita item-ke callback-e pathay ar truthy hole rakhe.
// Boolean nijei ekta function, tai filter(Boolean) likhe dile sob falsy bad jay.
// Khub chhoto ar sundor - kintu bipojjonok.
// 0, "" ar false-o falsy, tai valid data-o chup kore muche jay.
// Sudhu null/undefined sorate chaile explicit filter likho.

// ---- CODE ----
const rawNames = ["Soumya", "", null, "Riya", undefined, "Arjun", false, NaN];
const cleanNames = rawNames.filter(Boolean);

console.log("rawNames length =", rawNames.length);
console.log("cleanNames =", cleanNames);

const scores = [10, 0, 25, null, 0, 40, undefined];
const filteredScores = scores.filter(Boolean);
console.log("scores =", scores);
console.log("scores.filter(Boolean) =", filteredScores, "(BUG: valid 0 gulo hariye gelo)");

const safeScores = scores.filter((currentScore) => currentScore !== null && currentScore !== undefined);
console.log("Thik way -> safeScores =", safeScores);

const safeScoresShort = scores.filter((currentScore) => currentScore != null);
console.log("Chhoto version (!= null) =", safeScoresShort);

// ---- OUTPUT ----
// rawNames length = 8
// cleanNames = [ 'Soumya', 'Riya', 'Arjun' ]
// scores = [ 10, 0, 25, null, 0, 40, undefined ]
// scores.filter(Boolean) = [ 10, 25, 40 ] (BUG: valid 0 gulo hariye gelo)
// Thik way -> safeScores = [ 10, 0, 25, 0, 40 ]
// Chhoto version (!= null) = [ 10, 0, 25, 0, 40 ]

// ---- UTTOR (short answer) ----
// filter(Boolean) sob falsy item (0, "", false, null, undefined, NaN) sorie dey.
// Sudhu null/undefined sorate chaile filter(v => v != null) likho.
