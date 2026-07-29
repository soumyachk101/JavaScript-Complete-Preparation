/* =============================================================
   07-Arrays / 05-reduce / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you build a comma separated sentence from an array using reduce()?

// ---- BEKKHA (Bangla) ----
// Initial value "" (khali string) diye shuru kori ar protibar jure di.
// Trap: soja jog korle shurute ekta extra comma boshe jay.
// Fix: index 0 hole shudhu value dao, na hole separator soho dao.
// Ei kaje join() ek line-e hoy - reduce() shudhu bujhbar jonno.

// ---- CODE ----
const cityNames = ["Kolkata", "Delhi", "Mumbai"];

const buggySentence = cityNames.reduce(function (builtText, currentCity) {
  return builtText + ", " + currentCity;
}, "");

const cleanSentence = cityNames.reduce(function (builtText, currentCity, currentIndex) {
  return currentIndex === 0 ? currentCity : builtText + ", " + currentCity;
}, "");

console.log("buggySentence ->", buggySentence);
console.log("cleanSentence ->", cleanSentence);
console.log("join() diye ->", cityNames.join(", "));

// ---- OUTPUT ----
// buggySentence -> , Kolkata, Delhi, Mumbai
// cleanSentence -> Kolkata, Delhi, Mumbai
// join() diye -> Kolkata, Delhi, Mumbai

// ---- UTTOR (short answer) ----
// String jorate index 0 alada handle korte hoy, na hole shurute extra separator ashe.
