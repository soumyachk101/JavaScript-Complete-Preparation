/* =============================================================
   08-Strings / 02-search-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// How does indexOf() report the position of a substring inside a string?

// ---- EXPLANATION ----
// indexOf() returns the starting index of the first match, counted from 0.
// It's not a boolean — it returns a number, so use indexOf() when you need a position.
// The trap: it only gives the first match — to find later ones you need a loop.
// Passing a multi-character substring gives the index of the first
// character of that match.

// ---- CODE ----
const emailAddress = "soumya@example.com";

console.log("email ->", emailAddress);
console.log("index of @ ->", emailAddress.indexOf("@"));
console.log("index of example ->", emailAddress.indexOf("example"));
console.log("username part ->", emailAddress.slice(0, emailAddress.indexOf("@")));

// ---- OUTPUT ----
// email -> soumya@example.com
// index of @ -> 6
// index of example -> 7
// username part -> soumya

// ---- ANSWER ----
// indexOf() gives the 0-based start index of the first match; it's not a boolean.
