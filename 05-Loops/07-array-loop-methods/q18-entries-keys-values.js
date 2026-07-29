/* =============================================================
   05-Loops / 07-array-loop-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you get both index and value while using for...of?

// ---- EXPLANATION ----
// Plain for...of gives you the value, not the index. array.entries() gives
// an iterator where each item is an [index, value] pair. With
// destructuring you get both in one line. Trap: entries() is not an array,
// it's an iterator — logging it directly shows "Object [Array Iterator]
// {}"; use Array.from() or spread if you need an actual array.

// ---- CODE ----
const colorList = ["red", "green", "blue"];

for (const [currentIndex, currentColor] of colorList.entries()) {
  console.log(currentIndex, "->", currentColor);
}

console.log("entries() itself:", colorList.entries());
console.log("converted to an array:", [...colorList.entries()]);
console.log("keys only:", [...colorList.keys()]);

// ---- OUTPUT ----
// 0 -> red
// 1 -> green
// 2 -> blue
// entries() itself: Object [Array Iterator] {}
// converted to an array: [ [ 0, 'red' ], [ 1, 'green' ], [ 2, 'blue' ] ]
// keys only: [ 0, 1, 2 ]

// ---- ANSWER ----
// for (const [index, value] of list.entries()) -> gives you both index and value.
