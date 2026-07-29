/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q02
   ============================================================= */

// ---- QUESTION ----
// When you use < or > on strings, what values does JavaScript actually compare?

// ---- EXPLANATION ----
// < and > don't know dictionary/alphabet order — they compare each
// character's UTF-16 code unit number, one at a time from left to right.
// The decision is made at the first position where a difference is found,
// and the rest of the characters aren't looked at. So the result can
// often feel unexpected.

// ---- CODE ----
const wordApple = "apple";
const wordApply = "apply";
console.log("apple < apply ->", wordApple < wordApply);
console.log("code unit of e ->", "e".charCodeAt(0), "| code unit of y ->", "y".charCodeAt(0));

const wordCat = "cat";
const wordCarpenter = "carpenter";
console.log("cat < carpenter ->", wordCat < wordCarpenter);
console.log("3rd char compare -> t =", "t".charCodeAt(0), ", r =", "r".charCodeAt(0));

// ---- OUTPUT ----
// apple < apply -> true
// code unit of e -> 101 | code unit of y -> 121
// cat < carpenter -> false
// 3rd char compare -> t = 116 , r = 114

// ---- ANSWER ----
// < and > compare UTF-16 code unit numbers, character by character.
// The result is decided at the first difference found.
