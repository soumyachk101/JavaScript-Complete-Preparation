/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does a single emoji report a .length of 2 instead of 1?

// ---- EXPLANATION ----
// .length doesn't count visible characters — it counts UTF-16 code units.
// An emoji is written as a surrogate pair, meaning two code units — so its
// length is 2.
// This is why checking a character limit or using slice() can give the
// wrong result, and cutting in the middle of an emoji produces a broken character.

// ---- CODE ----
const rocketEmoji = "\u{1F680}";
const messageText = "Hi " + rocketEmoji;

console.log("emoji ->", rocketEmoji);
console.log("emoji .length ->", rocketEmoji.length);
console.log("message ->", messageText, "| .length ->", messageText.length);

console.log("emoji[0] code ->", rocketEmoji.charCodeAt(0));
console.log("emoji[1] code ->", rocketEmoji.charCodeAt(1));

const halfCut = messageText.slice(0, 4);
console.log("slice(0, 4) length ->", halfCut.length);
console.log("last piece is a lone half ->", halfCut.charCodeAt(3) >= 0xd800 && halfCut.charCodeAt(3) <= 0xdbff);

// ---- OUTPUT ----
// emoji -> 🚀
// emoji .length -> 2
// message -> Hi 🚀 | .length -> 5
// emoji[0] code -> 55357
// emoji[1] code -> 56960
// slice(0, 4) length -> 4
// last piece is a lone half -> true

// ---- ANSWER ----
// .length counts code units, not visible characters.
// An emoji is a surrogate pair of two code units, so its length is 2.
