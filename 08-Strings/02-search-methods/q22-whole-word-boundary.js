/* =============================================================
   08-Strings / 02-search-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you check that a word exists as a whole word and not just as part of a bigger word?

// ---- EXPLANATION ----
// includes() checks for a substring, so searching for "Java" also matches inside "JavaScript".
// For a whole-word match, you need the regex word boundary \b.
// \b means the position between a word character and a non-word character.
// The trap: when building a RegExp from a dynamic word, you need to escape
// special characters.

// ---- CODE ----
const firstNote = "I love JavaScript frameworks";
const secondNote = "I use Java and Python";

console.log("note 1 ->", firstNote);
console.log("includes Java ->", firstNote.includes("Java"));
console.log("whole word Java ->", /\bJava\b/.test(firstNote));

console.log("note 2 ->", secondNote);
console.log("includes Java ->", secondNote.includes("Java"));
console.log("whole word Java ->", /\bJava\b/.test(secondNote));

const wordToFind = "Java";
const wholeWordPattern = new RegExp("\\b" + wordToFind + "\\b");
console.log("dynamic pattern ->", wholeWordPattern);
console.log("dynamic test on note 2 ->", wholeWordPattern.test(secondNote));

// ---- OUTPUT ----
// note 1 -> I love JavaScript frameworks
// includes Java -> true
// whole word Java -> false
// note 2 -> I use Java and Python
// includes Java -> true
// whole word Java -> true
// dynamic pattern -> /\bJava\b/
// dynamic test on note 2 -> true

// ---- ANSWER ----
// includes() matches partial substrings; for a whole word use the /\bword\b/ regex.
