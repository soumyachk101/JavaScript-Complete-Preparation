/* =============================================================
   08-Strings / 01-string-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the difference between charAt(index) and [index] when the index is out of range?

// ---- BEKKHA (Bangla) ----
// Valid index-e duitai ekdom same character dey, kono parthokko nei.
// Kintu range-er baire gele bracket dey undefined, ar charAt dey empty
// string "" - duita ekdom alada jinis.
// Trap holo: undefined-er upor .toUpperCase() call korle TypeError,
// kintu ""-er upor korle chup chap "" ashe, tai bug lukiye thake.

// ---- CODE ----
const shortWord = "cat";

console.log("bracket [1] ->", shortWord[1]);
console.log("charAt(1) ->", shortWord.charAt(1));
console.log("bracket [10] ->", shortWord[10]);
console.log("charAt(10) ->", JSON.stringify(shortWord.charAt(10)));
console.log("charAt(10) length ->", shortWord.charAt(10).length);

try {
  console.log(shortWord[10].toUpperCase());
} catch (outOfRangeError) {
  console.log("undefined-e method ->", outOfRangeError.message);
}

// ---- OUTPUT ----
// bracket [1] -> a
// charAt(1) -> a
// bracket [10] -> undefined
// charAt(10) -> ""
// charAt(10) length -> 0
// undefined-e method -> Cannot read properties of undefined (reading 'toUpperCase')

// ---- UTTOR (short answer) ----
// Range-er baire bracket dey undefined, charAt dey empty string "".
