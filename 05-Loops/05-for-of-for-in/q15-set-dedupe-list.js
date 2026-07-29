/* =============================================================
   05-Loops / 05-for-of-for-in / Q15
   ============================================================= */

// ---- QUESTION ----
// How does a Set help you remove duplicates from a list?

// ---- EXPLANATION ----
// A Set stores only unique values, so adding a value that is already inside
// changes nothing. Passing an array to new Set() therefore drops duplicates,
// and the spread operator turns the Set back into a normal array.
// A Set is iterable, so for...of walks it in insertion order, one value per
// step - not a pair like a Map, just the value itself.

// ---- CODE ----
const submittedTags = ["css", "html", "css", "javascript", "html", "css"];
const uniqueTags = new Set(submittedTags);

for (const tagName of uniqueTags) {
  console.log("unique tag:", tagName);
}

console.log("original count:", submittedTags.length);
console.log("unique count:", uniqueTags.size);

const uniqueTagArray = [...uniqueTags];
console.log("back to array:", uniqueTagArray.join(", "));
console.log("has python:", uniqueTags.has("python"));

// ---- OUTPUT ----
// unique tag: css
// unique tag: html
// unique tag: javascript
// original count: 6
// unique count: 3
// back to array: css, html, javascript
// has python: false

// ---- ANSWER ----
// new Set(array) keeps only unique values, and [...set] turns it back into an
// array; for...of over the Set yields each value once.
