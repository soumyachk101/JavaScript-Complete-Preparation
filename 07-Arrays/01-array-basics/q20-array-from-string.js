/* =============================================================
   07-Arrays / 01-array-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Convert a string into an array of characters using Array.from(), and compare it
// with split("") and the spread operator.

// ---- BEKKHA (Bangla) ----
// Array.from() je kono iterable ba array-like jinis theke real array banay.
// String iterable, tai Array.from("Dhaka") protita character niye array dey.
// split("") o kachakachi kaj kore, kintu split UTF-16 code unit bhange -
// emoji ba special character-e seta bhul result dey, Array.from thik thake.
// Trap: Array.from(someString) ar Array.of(someString) ek noy - Array.of puro string
// ke ekta element banay, bhange na.

// ---- CODE ----
const cityName = "Dhaka";

const charsFromArrayFrom = Array.from(cityName);
const charsFromSplit = cityName.split("");
const charsFromSpread = [...cityName];

console.log("Array.from ->", charsFromArrayFrom);
console.log("split('') ->", charsFromSplit);
console.log("spread ->", charsFromSpread);
console.log("length ->", charsFromArrayFrom.length);
console.log("Array.of(cityName) ->", Array.of(cityName));

const emojiText = "hi\u{1F600}";
console.log("Array.from emoji length ->", Array.from(emojiText).length);
console.log("split emoji length ->", emojiText.split("").length);

// ---- OUTPUT ----
// Array.from -> [ 'D', 'h', 'a', 'k', 'a' ]
// split('') -> [ 'D', 'h', 'a', 'k', 'a' ]
// spread -> [ 'D', 'h', 'a', 'k', 'a' ]
// length -> 5
// Array.of(cityName) -> [ 'Dhaka' ]
// Array.from emoji length -> 3
// split emoji length -> 4

// ---- UTTOR (short answer) ----
// Array.from(string) protita character niye array banay.
// split("") emoji bhenge fele, Array.from bhange na.
