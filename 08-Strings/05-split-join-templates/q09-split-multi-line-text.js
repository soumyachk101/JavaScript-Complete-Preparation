/* =============================================================
   08-Strings / 05-split-join-templates / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you split a block of multi-line text into an array of lines?

// ---- EXPLANATION ----
// "\n" is the newline character, so split("\n") gives an array of lines.
// If the text has a trailing newline at the end, you'll get an extra
// empty line at the end — a trap.
// You can remove that with filter to drop empty lines.
// When debugging a line count, this empty line is exactly what throws the count off.

// ---- CODE ----
const noteBlock = "line one\nline two\nline three\n";
const rawLines = noteBlock.split("\n");
const usefulLines = rawLines.filter((line) => line !== "");

console.log("raw lines       :", JSON.stringify(rawLines));
console.log("raw count       :", rawLines.length);
console.log("after removing empties  :", JSON.stringify(usefulLines));
console.log("useful count    :", usefulLines.length);

// ---- OUTPUT ----
// raw lines       : ["line one","line two","line three",""]
// raw count       : 4
// after removing empties  : ["line one","line two","line three"]
// useful count    : 3

// ---- ANSWER ----
// split("\n") gives an array of lines; a trailing newline adds an empty element, so filter it out.
