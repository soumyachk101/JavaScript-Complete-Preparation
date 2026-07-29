/* =============================================================
   12-ES6-Features / 03-template-literals / Q17
   ============================================================= */

// ---- QUESTION ----
// What does String.raw do, and why does it help with backslash-heavy strings
// such as Windows paths and regex sources?

// ---- EXPLANATION ----
// String.raw is a built-in tag that returns the literal text of the template,
// with escape sequences left uninterpreted.
// In an ordinary template \n becomes a newline and \t becomes a tab; in a raw
// template they stay as the two characters backslash and n.
// That makes String.raw the honest way to write Windows paths and regular
// expression sources without doubling every backslash.
// The trap is that it is still a tag on a template literal, so ${...} is
// interpolated as usual - only the escape sequences are spared.

// ---- CODE ----
const rawPath = String.raw`C:\Users\new\table.txt`;
const cookedPath = `C:\Users\new\table.txt`;

console.log("raw path   :", rawPath);
console.log("raw length :", rawPath.length, "cooked length:", cookedPath.length);
console.log("cooked has a real newline:", cookedPath.includes("\n"));
console.log("cooked has a real tab    :", cookedPath.includes("\t"));

const decimalPattern = new RegExp(String.raw`\d+\.\d+`);
console.log("pattern source:", decimalPattern.source);
console.log("matches 3.14  :", decimalPattern.test("3.14"));

const folderName = "reports";
console.log("interpolation still works:", String.raw`C:\data\logs-${folderName}`);

// ---- OUTPUT ----
// raw path   : C:\Users\new\table.txt
// raw length : 22 cooked length: 19
// cooked has a real newline: true
// cooked has a real tab    : true
// pattern source: \d+\.\d+
// matches 3.14  : true
// interpolation still works: C:\data\logs-reports

// ---- ANSWER ----
// String.raw returns the template text with escape sequences left alone, so
// backslashes survive - ideal for paths and regex sources - while ${...} still
// interpolates.
