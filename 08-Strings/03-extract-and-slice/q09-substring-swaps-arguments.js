/* =============================================================
   08-Strings / 03-extract-and-slice / Q09
   ============================================================= */

// ---- QUESTION ----
// What does substring do when the start index is larger than the end index?

// ---- EXPLANATION ----
// substring silently SWAPS the two arguments — substring(4, 1) actually
// becomes substring(1, 4). slice would give an empty string here instead.
// Because of this silent swap, the bug is hard to catch, since the code
// doesn't throw an error but returns the wrong piece.

// ---- CODE ----
const productName = "Notebook";

console.log("substring(5, 2) ->", productName.substring(5, 2));
console.log("substring(2, 5) ->", productName.substring(2, 5));
console.log("slice(5, 2) ->", JSON.stringify(productName.slice(5, 2)));

// ---- OUTPUT ----
// substring(5, 2) -> teb
// substring(2, 5) -> teb
// slice(5, 2) -> ""

// ---- ANSWER ----
// substring swaps reversed arguments automatically; slice instead gives an empty string.
