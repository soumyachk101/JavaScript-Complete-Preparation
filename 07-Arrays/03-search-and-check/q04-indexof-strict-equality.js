/* =============================================================
   07-Arrays / 03-search-and-check / Q04
   ============================================================= */

// ---- QUESTION ----
// Show that indexOf() compares with strict equality by searching for the string "5"
// inside an array that holds the number 5, and then fix the search properly.

// ---- EXPLANATION ----
// Internally, indexOf() uses === (strict equality), not ==.
// So the string "5" and the number 5 are different things - if the types don't match, there's no match.
// This is a very common bug: data coming from form input or URL params is always a string.
// Trap: console.log often displays "5" and 5 almost identically, but their typeof is different.
// Solution: normalize the type using Number() or String() before comparing.

// ---- CODE ----
const scoreValues = [3, 5, 8, 13];
const userTypedScore = "5";

console.log("Step 1 - score values:", scoreValues);
console.log("Step 2 - user typed score:", userTypedScore, "typeof:", typeof userTypedScore);

console.log("Step 3 - indexOf string \"5\":", scoreValues.indexOf(userTypedScore));
console.log("Step 4 - indexOf number 5:", scoreValues.indexOf(5));

const normalizedScore = Number(userTypedScore);
console.log("Step 5 - after Number() conversion:", normalizedScore, "typeof:", typeof normalizedScore);
console.log("Step 6 - indexOf normalized score:", scoreValues.indexOf(normalizedScore));

console.log("Step 7 - loose == says:", userTypedScore == 5);
console.log("Step 8 - strict === says:", userTypedScore === 5);

const mixedFlags = [true, 1, "1"];
console.log("Step 9 - mixed flags:", mixedFlags);
console.log("Step 10 - indexOf(true):", mixedFlags.indexOf(true));
console.log("Step 11 - indexOf(1):", mixedFlags.indexOf(1));
console.log("Step 12 - indexOf(\"1\"):", mixedFlags.indexOf("1"));

// ---- OUTPUT ----
// Step 1 - score values: [ 3, 5, 8, 13 ]
// Step 2 - user typed score: 5 typeof: string
// Step 3 - indexOf string "5": -1
// Step 4 - indexOf number 5: 1
// Step 5 - after Number() conversion: 5 typeof: number
// Step 6 - indexOf normalized score: 1
// Step 7 - loose == says: true
// Step 8 - strict === says: false
// Step 9 - mixed flags: [ true, 1, '1' ]
// Step 10 - indexOf(true): 0
// Step 11 - indexOf(1): 1
// Step 12 - indexOf("1"): 2

// ---- ANSWER ----
// indexOf() uses strict ===, so "5" and 5 will never match, giving -1.
// If the input is a string, convert it with Number() first before searching.
