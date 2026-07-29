/* =============================================================
   07-Arrays / 03-search-and-check / Q13
   ============================================================= */

// ---- QUESTION ----
// Use findLastIndex() to find the position of the last error line in a log array,
// then slice everything that happened after that error.

// ---- BEKKHA (Bangla) ----
// findLastIndex() sesh theke khoje ar sob sesh match-er INDEX dey, na pele -1 dey.
// Index paowar por slice()/splice() diye oi position theke kaj kora jay.
// findLast() ar findLastIndex() jora - ekta element dey, onnota position dey.
// Trap: -1 pele slice(-1 + 1) mane slice(0) hoy, mane PUROTA array chole ashe.
// Tai slice korar age sob somoy index !== -1 check kore nite hobe.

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

// ---- UTTOR (short answer) ----
// findLastIndex() sesh match-er index dey, na pele -1 dey.
// -1 ke slice-e barasa bhabe use korle purota array chole ashe, tai age guard korte hobe.
