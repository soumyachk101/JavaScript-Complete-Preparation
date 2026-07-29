/* =============================================================
   07-Arrays / 01-array-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Convert a string into an array of characters using Array.from(), and compare it
// with split("") and the spread operator.

// ---- EXPLANATION ----
// Array.from() can build a real array from any iterable or array-like value.
// A string is iterable, so Array.from("Dhaka") gives an array of its characters.
// split("") works similarly, but split breaks on UTF-16 code units -
// this gives a wrong result for emoji or special characters, while Array.from stays correct.
// Trap: Array.from(someString) and Array.of(someString) are not the same - Array.of turns
// the whole string into a single element, it doesn't split it.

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

// ---- ANSWER ----
// Array.from(string) builds an array from its characters.
// split("") breaks apart emoji, Array.from does not.
