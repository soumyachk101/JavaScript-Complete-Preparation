/* =============================================================
   08-Strings / 03-extract-and-slice / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you extract just the first word of a sentence using indexOf and slice?

// ---- BEKKHA (Bangla) ----
// Prothom space-er index ber koro, tarpor slice(0, spacePosition).
// Kintu jodi ekta-i shobdo thake, space thake na ar indexOf -1 dey -
// tokhon slice(0, -1) hoye shesh character kete felbe. Ei trap ta khub common.
// Tai -1 case ta alada kore handle korte hobe.

// ---- CODE ----
function getFirstWord(sentenceText) {
  const spacePosition = sentenceText.indexOf(" ");
  if (spacePosition === -1) {
    return sentenceText;
  }
  return sentenceText.slice(0, spacePosition);
}

console.log("normal sentence ->", getFirstWord("JavaScript is fun"));
console.log("ek shobdo ->", getFirstWord("Hello"));
console.log("check na korle bhul ->", "Hello".slice(0, "Hello".indexOf(" ")));

// ---- OUTPUT ----
// normal sentence -> JavaScript
// ek shobdo -> Hello
// check na korle bhul -> Hell

// ---- UTTOR (short answer) ----
// Prothom space-er index ber kore slice koro, ar -1 case alada handle koro.
