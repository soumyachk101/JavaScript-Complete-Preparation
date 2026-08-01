/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q10
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `String.prototype.replace()` and
// `String.prototype.replaceAll()` when the search value is a plain string?

// ---- EXPLANATION ----
// `replace()` with a plain string argument replaces only the FIRST match.
// `replaceAll()` replaces EVERY match in one call. Before `replaceAll()`
// existed, the workaround was `replace()` with a global regex (`/x/g`),
// since a global regex makes `replace()` act on all matches too. Trap:
// calling `replaceAll()` with a non-global regex throws a TypeError - the
// regex must have the `g` flag if you pass a regex instead of a string.

// ---- CODE ----
const repeatedWordSentence = "cat sat on the cat mat with a cat";

console.log("replace() only hits first  :", repeatedWordSentence.replace("cat", "dog"));
console.log("replaceAll() hits every one :", repeatedWordSentence.replaceAll("cat", "dog"));

console.log(
  "old workaround with /g regex:",
  repeatedWordSentence.replace(/cat/g, "dog")
);

try {
  repeatedWordSentence.replaceAll(/cat/, "dog"); // no g flag
} catch (error) {
  console.log("replaceAll with non-global regex throws:", error.message);
}

// ---- OUTPUT ----
// replace() only hits first  : dog sat on the cat mat with a cat
// replaceAll() hits every one : dog sat on the dog mat with a dog
// old workaround with /g regex: dog sat on the dog mat with a dog
// replaceAll with non-global regex throws: String.prototype.replaceAll called with a non-global RegExp argument

// ---- ANSWER ----
// `replace()` with a string stops at the first match; `replaceAll()`
// replaces all matches, matching what a `/g` regex previously required for `replace()`.
