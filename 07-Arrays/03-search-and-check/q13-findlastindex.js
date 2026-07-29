/* =============================================================
   07-Arrays / 03-search-and-check / Q13
   ============================================================= */

// ---- QUESTION ----
// Use findLastIndex() to find the position of the last error line in a log array,
// then slice everything that happened after that error.

// ---- EXPLANATION ----
// findLastIndex() searches from the end and gives the INDEX of the last match, or -1 if not found.
// Once you have the index, you can work from that position using slice()/splice().
// findLast() and findLastIndex() are a pair - one gives the element, the other gives the position.
// Trap: if you get -1, slice(-1 + 1) becomes slice(0), meaning the WHOLE array comes back.
// So always check index !== -1 before slicing.

// ---- CODE ----
const serverLogLines = ["info start", "error timeout", "info retry", "error crash", "info done"];

console.log("Step 1 - log lines:", serverLogLines.length);

const lastErrorIndex = serverLogLines.findLastIndex((line) => line.startsWith("error"));
console.log("Step 2 - last error index:", lastErrorIndex);
console.log("Step 3 - last error line:", serverLogLines[lastErrorIndex]);

const firstErrorIndex = serverLogLines.findIndex((line) => line.startsWith("error"));
console.log("Step 4 - first error index:", firstErrorIndex);

console.log("Step 5 - lines after the last error:", serverLogLines.slice(lastErrorIndex + 1));

const lastFatalIndex = serverLogLines.findLastIndex((line) => line.startsWith("fatal"));
console.log("Step 6 - last fatal index (none exist):", lastFatalIndex);
console.log("Step 7 - naive slice with -1 gives everything:", serverLogLines.slice(lastFatalIndex + 1).length);

const safeTail = lastFatalIndex === -1 ? [] : serverLogLines.slice(lastFatalIndex + 1);
console.log("Step 8 - guarded slice result:", safeTail);

console.log("Step 9 - findLast pairs with it:", serverLogLines.findLast((line) => line.startsWith("error")));
console.log("Step 10 - at(-1) shows the final line:", serverLogLines.at(-1));

// ---- OUTPUT ----
// Step 1 - log lines: 5
// Step 2 - last error index: 3
// Step 3 - last error line: error crash
// Step 4 - first error index: 1
// Step 5 - lines after the last error: [ 'info done' ]
// Step 6 - last fatal index (none exist): -1
// Step 7 - naive slice with -1 gives everything: 5
// Step 8 - guarded slice result: []
// Step 9 - findLast pairs with it: error crash
// Step 10 - at(-1) shows the final line: info done

// ---- ANSWER ----
// findLastIndex() gives the last match's index, or -1 if not found.
// Using -1 directly with slice pulls in the whole array, so guard against it first.
