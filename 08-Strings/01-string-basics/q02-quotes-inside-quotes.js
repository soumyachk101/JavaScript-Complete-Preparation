/* =============================================================
   08-Strings / 01-string-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you put a quote character inside a string without breaking the string?

// ---- EXPLANATION ----
// If the same quote character that starts a string appears inside it,
// the engine thinks the string ends there, causing a syntax error.
// There are two solutions: wrap the string in the other type of quote,
// or escape the quote character with a backslash. The trap is forgetting
// to escape a double quote inside a double-quoted string — that code
// simply won't run.

// ---- CODE ----
const withSingleOutside = 'He said "JavaScript is fun"';
const withDoubleOutside = "It's Soumya's notebook";
const escapedDouble = "He said \"escaped like this\"";
const escapedSingle = 'It\'s escaped too';

console.log("wrapped in the other quote ->", withSingleOutside);
console.log("wrapped in the other quote ->", withDoubleOutside);
console.log("backslash escape ->", escapedDouble);
console.log("backslash escape ->", escapedSingle);

// ---- OUTPUT ----
// wrapped in the other quote -> He said "JavaScript is fun"
// wrapped in the other quote -> It's Soumya's notebook
// backslash escape -> He said "escaped like this"
// backslash escape -> It's escaped too

// ---- ANSWER ----
// Either wrap it in the other type of quote, or escape it with a backslash.
