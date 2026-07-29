/* =============================================================
   05-Loops / 07-array-loop-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you get both index and value while using for...of?

// ---- BEKKHA (Bangla) ----
// Shudhu for...of dile value pao, index pao na. array.entries() ekta
// iterator dey jekhane protita item [index, value] jora. Destructuring
// diye dutoi ek line-e pao. Trap: entries() array na, iterator — direct
// console.log korle "Object [Array Iterator] {}" dekhabe; array chaile
// Array.from() ba spread lagbe.

// ---- CODE ----
const colorList = ["red", "green", "blue"];

for (const [currentIndex, currentColor] of colorList.entries()) {
  console.log(currentIndex, "->", currentColor);
}

console.log("entries() nijei:", colorList.entries());
console.log("Array kore:", [...colorList.entries()]);
console.log("Shudhu keys:", [...colorList.keys()]);

// ---- OUTPUT ----
// 0 -> red
// 1 -> green
// 2 -> blue
// entries() nijei: Object [Array Iterator] {}
// Array kore: [ [ 0, 'red' ], [ 1, 'green' ], [ 2, 'blue' ] ]
// Shudhu keys: [ 0, 1, 2 ]

// ---- UTTOR (short answer) ----
// for (const [index, value] of list.entries()) -> index ar value dutoi pabe.
