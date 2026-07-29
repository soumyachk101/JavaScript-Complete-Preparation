/* =============================================================
   08-Strings / 03-extract-and-slice / Q14
   ============================================================= */

// ---- QUESTION ----
// What do at(), charAt() and bracket access return for an index that does
// not exist?

// ---- BEKKHA (Bangla) ----
// Tinta method tin rokom uttor dey - eta jana khub dorkari.
// at(99) ar text[99] dey undefined, kintu charAt(99) dey FAKA STRING.
// Tai charAt-er result ke sorasori compare korle bhul hote pare, karon
// faka string undefined noy. Undefined check korle at() beshi predictable.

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

// ---- UTTOR (short answer) ----
// at ar bracket dey undefined, charAt dey faka string.
