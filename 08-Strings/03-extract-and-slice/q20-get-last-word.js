/* =============================================================
   08-Strings / 03-extract-and-slice / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you extract the last word of a sentence, and how do trailing spaces
// break the naive approach?

// ---- EXPLANATION ----
// Slicing from lastIndexOf(" ") + 1 gives the last word.
// But if there's a trailing space at the end of the sentence, you'll get an empty string.
// So it's wise to trim() first — this comes up often with real user input.
// Alternative: trim().split(" ") and take the last element of the array.

// ---- CODE ----
function getLastWord(sentenceText) {
  const cleanedText = sentenceText.trim();
  return cleanedText.slice(cleanedText.lastIndexOf(" ") + 1);
}

console.log("normal ->", getLastWord("I love JavaScript"));
console.log("with a trailing space ->", getLastWord("I love JavaScript   "));
console.log("wrong without trim ->", JSON.stringify("I love JavaScript   ".slice("I love JavaScript   ".lastIndexOf(" ") + 1)));

// ---- OUTPUT ----
// normal -> JavaScript
// with a trailing space -> JavaScript
// wrong without trim -> ""

// ---- ANSWER ----
// trim() first, then slice from lastIndexOf(" ") + 1.
