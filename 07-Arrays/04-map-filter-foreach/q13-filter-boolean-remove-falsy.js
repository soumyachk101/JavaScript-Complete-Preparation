/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q13
   ============================================================= */

// ---- QUESTION ----
// What does filter(Boolean) do and which values does it remove?

// ---- EXPLANATION ----
// Boolean itself is a function - given a value, it returns true/false.
// filter(Boolean) means checking every element with Boolean().
// There are 6 falsy values total: false, 0, "", null, undefined, NaN - these get dropped.
// Careful: "0" (string) and [] are truthy, so these do not get dropped.

// ---- CODE ----
const messyValues = [0, "Rice", "", null, 42, undefined, NaN, false, "0", []];

const cleanValues = messyValues.filter(Boolean);

console.log("messyValues length ->", messyValues.length);
console.log("cleanValues ->", cleanValues);
console.log("Boolean('0') ->", Boolean("0"), "| Boolean([]) ->", Boolean([]));

// ---- OUTPUT ----
// messyValues length -> 10
// cleanValues -> [ 'Rice', 42, '0', [] ]
// Boolean('0') -> true | Boolean([]) -> true

// ---- ANSWER ----
// filter(Boolean) removes 6 falsy values; "0" and [] are truthy so they stay.
