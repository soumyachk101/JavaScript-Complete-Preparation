/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does split("") break an emoji apart while the spread operator keeps it whole?

// ---- BEKKHA (Bangla) ----
// split("") string-ke code unit dhore kete dey, tai surrogate pair bhenge
// duita ordha character hoye jay - print korle broken box dekha jay.
// Spread [...text] string iterator use kore, ar sei iterator code point
// dhore chole - tai emoji ek tukro thake.
// Reverse ba shuffle korte gele ei difference-tai bug-er root.

// ---- CODE ----
const partyText = "Hi\u{1F389}";
console.log("text ->", partyText);

const splitPieces = partyText.split("");
console.log("split('') count ->", splitPieces.length);
console.log("split('') last piece code ->", splitPieces[splitPieces.length - 1].charCodeAt(0));

const spreadPieces = [...partyText];
console.log("spread count ->", spreadPieces.length);
console.log("spread last piece ->", spreadPieces[spreadPieces.length - 1]);
console.log("spread last piece code point ->", spreadPieces[spreadPieces.length - 1].codePointAt(0));

console.log("safe reverse ->", [...partyText].reverse().join(""));

// ---- OUTPUT ----
// text -> Hi🎉
// split('') count -> 4
// split('') last piece code -> 57225
// spread count -> 3
// spread last piece -> 🎉
// spread last piece code point -> 127881
// safe reverse -> 🎉iH

// ---- UTTOR (short answer) ----
// split("") code unit dhore kate, tai emoji bhenge jay.
// [...text] iterator use kore code point dhore kate, emoji ashto thake.
