/* =============================================================
   08-Strings / 05-split-join-templates / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you break a sentence into individual words using split(" ")?

// ---- EXPLANATION ----
// split() cuts a string into an array; the original string doesn't change.
// Passing " " as the separator makes a cut at every space.
// Remember that the return type is an array, not a string — so length
// means word count, not character count.

// ---- CODE ----
const sentence = "Soumya loves plain JavaScript";
const wordList = sentence.split(" ");

console.log("original sentence    :", sentence);
console.log("split result    :", JSON.stringify(wordList));
console.log("word count      :", wordList.length);
console.log("first word    :", wordList[0]);
console.log("original is still:", sentence);

// ---- OUTPUT ----
// original sentence    : Soumya loves plain JavaScript
// split result    : ["Soumya","loves","plain","JavaScript"]
// word count      : 4
// first word    : Soumya
// original is still: Soumya loves plain JavaScript

// ---- ANSWER ----
// split(" ") cuts on spaces into an array of words; the original string stays unchanged.
