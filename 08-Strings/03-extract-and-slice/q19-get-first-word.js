/* =============================================================
   08-Strings / 03-extract-and-slice / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you extract just the first word of a sentence using indexOf and slice?

// ---- EXPLANATION ----
// Find the index of the first space, then slice(0, spacePosition).
// But if there's only one word, there's no space, and indexOf returns -1
// — then slice(0, -1) would cut off the last character. This trap is very
// common. So the -1 case needs to be handled separately.

// ---- CODE ----
function getFirstWord(sentenceText) {
  const spacePosition = sentenceText.indexOf(" ");
  if (spacePosition === -1) {
    return sentenceText;
  }
  return sentenceText.slice(0, spacePosition);
}

console.log("normal sentence ->", getFirstWord("JavaScript is fun"));
console.log("single word ->", getFirstWord("Hello"));
console.log("wrong without the check ->", "Hello".slice(0, "Hello".indexOf(" ")));

// ---- OUTPUT ----
// normal sentence -> JavaScript
// single word -> Hello
// wrong without the check -> Hell

// ---- ANSWER ----
// Find the index of the first space and slice on it, handling the -1 case separately.
