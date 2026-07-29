/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q01
   ============================================================= */

// ---- QUESTION ----
// What are the three ways to write a string literal, and when do you use each?

// ---- EXPLANATION ----
// Single quotes and double quotes behave identically - pick one and stay
// consistent, switching only to avoid escaping a quote inside the text.
// Backticks are template literals: they allow ${ } interpolation and real line
// breaks, so they are the default choice whenever a value goes into the text.

// ---- CODE ----
const singleQuoted = 'He said "hello"';
const doubleQuoted = "It's a nice day";
const userName = "Soumya";
const backticked = `Welcome ${userName}, you have ${2 + 3} new messages`;

console.log(singleQuoted);
console.log(doubleQuoted);
console.log(backticked);

console.log(`Multi-line
without any escape characters`);

// ---- OUTPUT ----
// He said "hello"
// It's a nice day
// Welcome Soumya, you have 5 new messages
// Multi-line
// without any escape characters

// ---- ANSWER ----
// Single and double quotes are equivalent; backticks add ${ } interpolation
// and real line breaks.
