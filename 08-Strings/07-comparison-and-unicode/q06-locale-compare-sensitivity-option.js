/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q06
   ============================================================= */

// ---- QUESTION ----
// How can localeCompare treat "SOUMYA" and "soumya" as equal without lowercasing?

// ---- EXPLANATION ----
// localeCompare accepts options as its third argument; passing
// sensitivity: "accent" ignores case but keeps accent differences.
// sensitivity: "base" ignores both case and accents.
// A result of 0 means the two strings are considered equal.
// This is more correct than toLowerCase(), because it follows locale rules.

// ---- CODE ----
const storedName = "soumya";
const typedName = "SOUMYA";

console.log("default compare ->", storedName.localeCompare(typedName));
console.log("sensitivity accent ->", storedName.localeCompare(typedName, "en", { sensitivity: "accent" }));

const plainWord = "resume";
const accentedWord = "r\u00E9sum\u00E9";
console.log("accented word ->", accentedWord);
console.log("sensitivity accent (resume vs accented) ->", plainWord.localeCompare(accentedWord, "en", { sensitivity: "accent" }));
console.log("sensitivity base (resume vs accented) ->", plainWord.localeCompare(accentedWord, "en", { sensitivity: "base" }));

// ---- OUTPUT ----
// default compare -> -1
// sensitivity accent -> 0
// accented word -> résumé
// sensitivity accent (resume vs accented) -> -1
// sensitivity base (resume vs accented) -> 0

// ---- ANSWER ----
// sensitivity: "accent" ignores case, "base" ignores both case and accents.
// A return of 0 means both strings are considered equal.
