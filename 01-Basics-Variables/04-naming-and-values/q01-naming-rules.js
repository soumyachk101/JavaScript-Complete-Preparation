/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q01
   ============================================================= */

// ---- QUESTION ----
// What are the rules for a legal variable name in JavaScript?

// ---- EXPLANATION ----
// A name may contain letters, digits, underscore and the dollar sign, but it
// cannot START with a digit. Spaces are not allowed, and reserved words like
// let, class, return or function cannot be used as names.
// Names are also case sensitive, so userName and username are two different
// variables.

// ---- CODE ----
const userName = "Soumya";        // letters
const user_name = "underscore ok";
const $element = "dollar ok";
const user2 = "digit not at the start";

console.log(userName, "|", user_name, "|", $element, "|", user2);

// Illegal, shown as comments because they are SyntaxErrors:
// const 2user = "x";             // starts with a digit
// const first name = "x";        // contains a space
// const class = "x";             // reserved word

console.log("illegal names are rejected at parse time");

// ---- OUTPUT ----
// Soumya | underscore ok | dollar ok | digit not at the start
// illegal names are rejected at parse time

// ---- ANSWER ----
// Letters, digits, _ and $ - never starting with a digit, no spaces, no
// reserved words, and case sensitive.
