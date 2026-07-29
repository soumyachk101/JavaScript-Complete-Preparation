/* =============================================================
   08-Strings / 03-extract-and-slice / Q14
   ============================================================= */

// ---- QUESTION ----
// What do at(), charAt() and bracket access return for an index that does
// not exist?

// ---- EXPLANATION ----
// The three methods give three different answers — this is important to know.
// at(99) and text[99] give undefined, but charAt(99) gives an EMPTY STRING.
// So directly comparing charAt's result can go wrong, because an empty
// string is not undefined. Checking for undefined makes at() more predictable.

// ---- CODE ----
const shortWord = "hi";

console.log("at(99) ->", shortWord.at(99));
console.log("bracket [99] ->", shortWord[99]);
console.log("charAt(99) ->", JSON.stringify(shortWord.charAt(99)));
console.log("charAt undefined? ->", shortWord.charAt(99) === undefined);

// ---- OUTPUT ----
// at(99) -> undefined
// bracket [99] -> undefined
// charAt(99) -> ""
// charAt undefined? -> false

// ---- ANSWER ----
// at and bracket access give undefined, charAt gives an empty string.
