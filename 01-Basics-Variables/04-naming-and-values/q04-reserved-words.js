/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q04
   ============================================================= */

// ---- QUESTION ----
// What are reserved words, and what happens if you use one as a variable name?

// ---- EXPLANATION ----
// Reserved words are the keywords the language itself uses: let, const, class,
// return, function, if, for, new, this, typeof and so on. Using one as a
// variable name is a SyntaxError, so the file will not even start.
// Note that some names like undefined, NaN or Infinity are not keywords but
// are still terrible choices.

// ---- CODE ----
// All of these are SyntaxErrors, so they stay as comments:
// let class = "x";
// let return = 5;
// const new = 1;

// Legal but confusing - avoid:
const undefinedLooking = undefined;

console.log("reserved words cannot be identifiers");
console.log("this value really is undefined:", undefinedLooking);
console.log("typeof keyword still works:", typeof "abc");

// ---- OUTPUT ----
// reserved words cannot be identifiers
// this value really is undefined: undefined
// typeof keyword still works: string

// ---- ANSWER ----
// Language keywords - using one as a name is a SyntaxError and the file will
// not run.
