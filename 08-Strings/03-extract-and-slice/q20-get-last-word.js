/* =============================================================
   08-Strings / 03-extract-and-slice / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you extract the last word of a sentence, and how do trailing spaces
// break the naive approach?

// ---- BEKKHA (Bangla) ----
// lastIndexOf(" ") + 1 theke slice korle shesh shobdo pao.
// Kintu sentence-er shese jodi space thake, tahole tumi faka string pabe.
// Tai age trim() kore neoa buddhimaner kaj - eta real user input-e prai lage.
// Alternative: trim().split(" ") kore array-r shesh element neoa.

// ---- CODE ----
function getLastWord(sentenceText) {
  const cleanedText = sentenceText.trim();
  return cleanedText.slice(cleanedText.lastIndexOf(" ") + 1);
}

console.log("normal ->", getLastWord("I love JavaScript"));
console.log("trailing space soho ->", getLastWord("I love JavaScript   "));
console.log("trim chara bhul ->", JSON.stringify("I love JavaScript   ".slice("I love JavaScript   ".lastIndexOf(" ") + 1)));

// ---- OUTPUT ----
// normal -> JavaScript
// trailing space soho -> JavaScript
// trim chara bhul -> ""

// ---- UTTOR (short answer) ----
// trim() koro, tarpor lastIndexOf(" ") + 1 theke slice koro.
