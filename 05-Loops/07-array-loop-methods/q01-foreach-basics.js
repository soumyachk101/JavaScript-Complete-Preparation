/* =============================================================
   05-Loops / 07-array-loop-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// What does forEach do, and what does it return?

// ---- EXPLANATION ----
// forEach runs a callback once for every element. The callback receives
// three things: value, index, and the full array. Most importantly —
// forEach doesn't RETURN anything, it always gives undefined. So writing
// "const result = list.forEach(...)" makes result undefined.
// forEach is only for SIDE EFFECTS (printing, saving to a DB).

// ---- CODE ----
const fruitList = ["apple", "banana", "cherry"];

fruitList.forEach(function (currentFruit, currentIndex) {
  console.log("Index", currentIndex, "->", currentFruit);
});

const returnedValue = fruitList.forEach((currentFruit) => currentFruit);
console.log("what did forEach return?", returnedValue);

// ---- OUTPUT ----
// Index 0 -> apple
// Index 1 -> banana
// Index 2 -> cherry
// what did forEach return? undefined

// ---- ANSWER ----
// forEach = do something for every element, but it returns undefined.
// Use map if you need a new array.
