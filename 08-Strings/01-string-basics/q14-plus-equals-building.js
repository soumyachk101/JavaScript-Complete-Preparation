/* =============================================================
   08-Strings / 01-string-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you build up a string step by step in a loop using the += operator?

// ---- EXPLANATION ----
// += means taking the old value, joining a new piece onto it, and storing
// it back into the same variable, so running it in a loop grows the string.
// Strings are immutable, so a new string is created each time and the
// variable points to that new one.
// The trap is that declaring with const causes += to throw an error, and
// if the variable starts as undefined instead of "", the text "undefined"
// ends up mixed in.

// ---- CODE ----
const wordList = ["JavaScript", "is", "fun"];
let sentenceBuilder = "";

for (const singleWord of wordList) {
  sentenceBuilder += singleWord + " ";
  console.log("current state ->", JSON.stringify(sentenceBuilder));
}

console.log("after trim ->", sentenceBuilder.trim());

let brokenBuilder;
brokenBuilder += "start";
console.log("without initializing ->", brokenBuilder);

// ---- OUTPUT ----
// current state -> "JavaScript "
// current state -> "JavaScript is "
// current state -> "JavaScript is fun "
// after trim -> JavaScript is fun
// without initializing -> undefinedstart

// ---- ANSWER ----
// += appends onto the old string; you must initialize it with "" first.
