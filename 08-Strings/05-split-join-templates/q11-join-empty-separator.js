/* =============================================================
   08-Strings / 05-split-join-templates / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you rebuild the original string from a character array using join("")?

// ---- BEKKHA (Bangla) ----
// join("") majhe kichhui bosay na, tai character array abar ek string hoy.
// split("") ar join("") eksathe perfect round trip - eta reverse korar
// classic recipe: split -> reverse -> join.
// Trap: join() khali chhere dile default comma ase, tai "" likhte bhulben na.

// ---- CODE ----
const originalWord = "stream";
const letterList = originalWord.split("");
const rebuiltWord = letterList.join("");
const reversedWord = originalWord.split("").reverse().join("");

console.log("letter array    :", JSON.stringify(letterList));
console.log("rebuild kora    :", rebuiltWord);
console.log("mul-er sathe mile?:", rebuiltWord === originalWord);
console.log("ulto kore        :", reversedWord);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// join("") separator chhara jode dey, tai split("") + join("") mul string firiye ane.
