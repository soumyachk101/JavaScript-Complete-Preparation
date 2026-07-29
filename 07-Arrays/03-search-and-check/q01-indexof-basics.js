/* =============================================================
   07-Arrays / 03-search-and-check / Q01
   ============================================================= */

// ---- QUESTION ----
// Use indexOf() to find the position of a fruit inside an array of fruit names.
// Also show what indexOf() returns when the fruit is not present in the array.

// ---- EXPLANATION ----
// indexOf() searches inside the array and returns the index of the first match.
// If it doesn't find a match, it returns -1, not undefined.
// Trap: don't mistake -1 for an index, because -1 means "not found".
// An even bigger trap: writing if (indexOf(...)) makes index 0 falsy, so you
// always need to explicitly compare using !== -1.

// ---- CODE ----
const fruitNames = ["apple", "banana", "cherry", "mango"];

console.log("Step 1 - fruit list:", fruitNames);
console.log("Step 2 - index of cherry:", fruitNames.indexOf("cherry"));
console.log("Step 3 - index of apple:", fruitNames.indexOf("apple"));
console.log("Step 4 - index of grape (missing):", fruitNames.indexOf("grape"));

const grapePosition = fruitNames.indexOf("grape");
console.log("Step 5 - is grape present?", grapePosition !== -1);

const applePosition = fruitNames.indexOf("apple");
console.log("Step 6 - wrong check if(applePosition):", Boolean(applePosition));
console.log("Step 7 - right check applePosition !== -1:", applePosition !== -1);

// ---- OUTPUT ----
// Step 1 - fruit list: [ 'apple', 'banana', 'cherry', 'mango' ]
// Step 2 - index of cherry: 2
// Step 3 - index of apple: 0
// Step 4 - index of grape (missing): -1
// Step 5 - is grape present? false
// Step 6 - wrong check if(applePosition): false
// Step 7 - right check applePosition !== -1: true

// ---- ANSWER ----
// indexOf() gives the index of the first match, or -1 if not found.
// For a presence check, always write `!== -1`, not just a plain if().
