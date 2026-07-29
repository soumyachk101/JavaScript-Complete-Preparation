/* =============================================================
   05-Loops / 07-array-loop-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// What happens if you call reduce without an initial value?

// ---- EXPLANATION ----
// Without an initial value, reduce makes the first element the accumulator
// and starts from the second element. This works fine for summing numbers.
// But on an EMPTY array without an initial value, reduce throws a
// TypeError. And if you're building an object, skipping the initial value
// would make the first element become the object — breaking the whole
// logic. So always provide an initial value.

// ---- CODE ----
const numberList = [5, 10, 15];

console.log("with initial:", numberList.reduce((acc, cur) => acc + cur, 0));
console.log("without initial:", numberList.reduce((acc, cur) => acc + cur));

try {
  const emptyList = [];
  emptyList.reduce((acc, cur) => acc + cur);
} catch (caughtError) {
  console.log("empty array + no initial ->", caughtError.constructor.name);
  console.log("Message:", caughtError.message);
}

console.log("empty array + initial:", [].reduce((acc, cur) => acc + cur, 0));

// ---- OUTPUT ----
// with initial: 30
// without initial: 30
// empty array + no initial -> TypeError
// Message: Reduce of empty array with no initial value
// empty array + initial: 0

// ---- ANSWER ----
// Always provide an initial value — skipping it on an empty array throws a TypeError.
