/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q13
   ============================================================= */

// ---- QUESTION ----
// How does spreading a string, e.g. [...someString], split it into an array
// of characters?

// ---- EXPLANATION ----
// Strings are iterable, so [...someString] walks the string one Unicode
// code point at a time and collects each one into a new array - the same
// mechanism that powers [...array]. This differs from someString.split("")
// in one important way: split("") cuts by UTF-16 code unit, so it can break
// certain multi-byte characters (like some emoji) into broken halves, while
// spread is code-point aware and keeps them intact. Plain ASCII text behaves
// identically either way, which is what this example uses.

// ---- CODE ----
const greeting = "Hello";

const charactersWithSpread = [...greeting];
const charactersWithSplit = greeting.split("");

console.log("charactersWithSpread:", charactersWithSpread);
console.log("charactersWithSplit :", charactersWithSplit);
console.log("length matches source?", charactersWithSpread.length === greeting.length);

// ---- OUTPUT ----
// charactersWithSpread: [ 'H', 'e', 'l', 'l', 'o' ]
// charactersWithSplit : [ 'H', 'e', 'l', 'l', 'o' ]
// length matches source? true

// ---- ANSWER ----
// [...someString] iterates the string's Unicode code points into a new array;
// for plain ASCII it matches split(""), but it is safer for multi-byte characters.
