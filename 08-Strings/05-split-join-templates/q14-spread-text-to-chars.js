/* =============================================================
   08-Strings / 05-split-join-templates / Q14
   ============================================================= */

// ---- QUESTION ----
// What does the spread syntax [...text] do to a string, and how is it different from split("")?

// ---- EXPLANATION ----
// Strings are iterable, so writing [...text] creates an array of characters.
// Difference: spread works on code POINTS, while split("") works on code UNITS.
// So a surrogate pair (like a large Unicode character) stays intact with
// spread, but gets split into two pieces with split(""). For normal ASCII
// text, both behave the same.

// ---- CODE ----
const plainText = "node";
const spreadChars = [...plainText];
const bigCharText = "A\u{1F600}B";

console.log("spread result   :", JSON.stringify(spreadChars));
console.log("split result    :", JSON.stringify(plainText.split("")));
console.log("spread length (big text):", [...bigCharText].length);
console.log("split length (big text) :", bigCharText.split("").length);

// ---- OUTPUT ----
// spread result   : ["n","o","d","e"]
// split result    : ["n","o","d","e"]
// spread length (big text): 3
// split length (big text) : 4

// ---- ANSWER ----
// [...text] gives a character array based on code points, making it safer than split("").
