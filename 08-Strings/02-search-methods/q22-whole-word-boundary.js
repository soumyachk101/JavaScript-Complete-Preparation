/* =============================================================
   08-Strings / 02-search-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you check that a word exists as a whole word and not just as part of a bigger word?

// ---- BEKKHA (Bangla) ----
// includes() substring dekhe, tai "Java" khujle "JavaScript"-eo true ashe.
// Whole word match-er jonno regex word boundary \b use korte hoy.
// \b mane word character ar non-word character-er majhkhan-er jayga.
// Trap: dynamic word diye RegExp banale special character escape kora lage.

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

// ---- UTTOR (short answer) ----
// includes() partial match dhore; whole word chaile /\bword\b/ regex use koro.
