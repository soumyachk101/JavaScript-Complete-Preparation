/* =============================================================
   08-Strings / 02-search-methods / Q16
   ============================================================= */

// ---- QUESTION ----
// How does adding the g flag change what match() returns?

// ---- EXPLANATION ----
// With the g flag, match() returns a simple array of all matches.
// But at that point the capture groups, .index, and .input are all lost.
// The trap: students think adding g gives more info — it's actually the
// opposite, less info. If you need a count, using .length on the g version
// is the easiest way.

// ---- CODE ----
const fruitLine = "apple, banana, apple, cherry, apple";
const allApples = fruitLine.match(/apple/g);
const oneApple = fruitLine.match(/apple/);

console.log("line ->", fruitLine);
console.log("with g flag ->", allApples);
console.log("how many ->", allApples.length);
console.log("g flag index property ->", allApples.index);
console.log("without g index property ->", oneApple.index);

// ---- OUTPUT ----
// line -> apple, banana, apple, cherry, apple
// with g flag -> [ 'apple', 'apple', 'apple' ]
// how many -> 3
// g flag index property -> undefined
// without g index property -> 0

// ---- ANSWER ----
// With g, you get a flat array of all matches, but no groups or .index.
