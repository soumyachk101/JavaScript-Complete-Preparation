/* =============================================================
   08-Strings / 04-transform-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// How does replaceAll() work with a plain string pattern, and why is it
// easier than writing a regex?

// ---- EXPLANATION ----
// replaceAll(searchText, newText) swaps EVERY occurrence in one call and
// returns a new string, leaving the original untouched.
// With a string pattern there is no escaping to worry about, so characters
// like "." or "(" are matched literally instead of as regex syntax.
// Trap: a regex /./ would match any character, while replaceAll(".", "-")
// only touches real dots — that difference is the whole reason to prefer it.

// ---- CODE ----
const csvRow = "name;age;city;country";
console.log("semicolons -> commas ->", csvRow.replaceAll(";", ","));

const versionText = "v1.2.3";
console.log("literal dots ->", versionText.replaceAll(".", "-"));
console.log("regex any char ->", versionText.replace(/./g, "-"));

const spacedPhrase = "one two three";
console.log("spaces removed ->", spacedPhrase.replaceAll(" ", ""));
console.log("original intact ->", spacedPhrase);

// ---- OUTPUT ----
// semicolons -> commas -> name,age,city,country
// literal dots -> v1-2-3
// regex any char -> ------
// spaces removed -> onetwothree
// original intact -> one two three

// ---- ANSWER ----
// replaceAll() with a string pattern replaces every occurrence literally,
// so regex-special characters like "." need no escaping.
