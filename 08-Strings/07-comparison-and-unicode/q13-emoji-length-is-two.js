/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does a single emoji report a .length of 2 instead of 1?

// ---- BEKKHA (Bangla) ----
// .length visible character gone na, eta UTF-16 code unit gone.
// Emoji surrogate pair diye lekha hoy, mane duita code unit - tai length 2.
// Ei jonno character limit check ba slice() kora bhul result dey,
// ar emoji-r majhkhane kete dile broken character ashe.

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

// ---- UTTOR (short answer) ----
// .length code unit gone, visible character noy.
// Emoji duita code unit-er surrogate pair, tai length 2.
