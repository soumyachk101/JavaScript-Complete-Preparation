/* =============================================================
   07-Arrays / 05-reduce / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you build a comma separated sentence from an array using reduce()?

// ---- EXPLANATION ----
// We start with an initial value of "" (empty string) and join each item to it.
// Trap: adding it plainly puts an extra comma at the very beginning.
// Fix: at index 0 just use the value, otherwise include the separator too.
// join() does this in a single line - reduce() here is just for understanding it.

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
console.log("using join() ->", cityNames.join(", "));

// ---- OUTPUT ----
// buggySentence -> , Kolkata, Delhi, Mumbai
// cleanSentence -> Kolkata, Delhi, Mumbai
// using join() -> Kolkata, Delhi, Mumbai

// ---- ANSWER ----
// Handling index 0 separately is needed when joining strings, otherwise you get an extra separator at the start.
