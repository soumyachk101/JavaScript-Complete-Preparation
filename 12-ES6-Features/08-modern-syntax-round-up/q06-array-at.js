/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you access an array element by a negative index (counting from the
// end) without manually computing `array.length - 1`?

// ---- EXPLANATION ----
// `Array.prototype.at(index)` accepts positive indices like brackets, but
// also negative indices counted from the end: `array.at(-1)` is the last
// element, `array.at(-2)` the second-to-last. Bracket notation `array[-1]`
// does NOT do this - it looks up a property literally named "-1", which
// arrays don't have, and silently returns `undefined`. `.at()` exists so you
// don't have to write the error-prone `array[array.length - 1]` pattern.

// ---- CODE ----
const fruitBasket = ["apple", "banana", "cherry", "date"];

console.log("last via .at(-1)         :", fruitBasket.at(-1));
console.log("last via length - 1      :", fruitBasket[fruitBasket.length - 1]);
console.log("second-to-last via .at(-2):", fruitBasket.at(-2));
console.log("first via .at(0)         :", fruitBasket.at(0));

console.log("bracket with -1 (broken) :", fruitBasket[-1]);

// ---- OUTPUT ----
// last via .at(-1)         : date
// last via length - 1      : date
// second-to-last via .at(-2): cherry
// first via .at(0)         : apple
// bracket with -1 (broken) : undefined

// ---- ANSWER ----
// `array.at(-1)` reads from the end directly; plain bracket indexing has no
// negative-index support and returns undefined instead.
