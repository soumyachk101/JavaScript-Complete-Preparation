/* =============================================================
   05-Loops / 06-nested-loops / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you build every combination of two different arrays with nested loops?

// ---- EXPLANATION ----
// When the outer loop and the inner loop walk two different arrays, every item
// of the first array gets paired with every item of the second array.
// The result is called the cartesian product, and its size is the first length
// multiplied by the second length, so three sizes and two colors give six rows.
// This is the pattern behind product variants, seating charts, and any listing
// where each option of one list must meet each option of another list.

// ---- CODE ----
const shirtSizeList = ["S", "M", "L"];
const shirtColorList = ["red", "blue"];
const variantList = [];

for (const currentSize of shirtSizeList) {
  for (const currentColor of shirtColorList) {
    variantList.push(currentSize + "-" + currentColor);
  }
}

for (const currentVariant of variantList) {
  console.log("variant:", currentVariant);
}
console.log("total variants:", variantList.length);

// ---- OUTPUT ----
// variant: S-red
// variant: S-blue
// variant: M-red
// variant: M-blue
// variant: L-red
// variant: L-blue
// total variants: 6

// ---- ANSWER ----
// Loop the first array on the outside and the second on the inside; the pairs
// produced are the cartesian product and the count is length one times length two.
