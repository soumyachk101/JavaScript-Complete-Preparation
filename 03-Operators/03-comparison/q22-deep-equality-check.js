/* =============================================================
   03-Operators / 03-comparison / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you check whether two nested structures hold the same data?

// ---- EXPLANATION ----
// There is no built-in deep equality operator, so you either serialise or walk
// the structure yourself.
// JSON.stringify is a one-liner but it is order-sensitive, drops undefined
// values and functions, and turns Dates into strings - so it gives wrong answers
// on real data.
// A recursive walk compares keys and values properly: same key count, then every
// key present on both sides with recursively equal values.
// Use Object.is at the leaves so NaN compares equal to NaN.
// In production reach for a tested library or Node's assert.deepStrictEqual
// rather than shipping your own.

// ---- CODE ----
function deepEquals(leftValue, rightValue) {
  if (Object.is(leftValue, rightValue)) return true;
  if (typeof leftValue !== "object" || typeof rightValue !== "object") return false;
  if (leftValue === null || rightValue === null) return false;
  if (Array.isArray(leftValue) !== Array.isArray(rightValue)) return false;

  const leftKeys = Object.keys(leftValue);
  const rightKeys = Object.keys(rightValue);
  if (leftKeys.length !== rightKeys.length) return false;

  return leftKeys.every(
    (currentKey) =>
      Object.prototype.hasOwnProperty.call(rightValue, currentKey) &&
      deepEquals(leftValue[currentKey], rightValue[currentKey])
  );
}

const orderOne = { id: 1, items: ["pen", "book"], meta: { paid: true } };
const orderTwo = { id: 1, items: ["pen", "book"], meta: { paid: true } };
const orderThree = { id: 1, items: ["pen"], meta: { paid: true } };

console.log("=== identity    :", orderOne === orderTwo);
console.log("deepEquals same :", deepEquals(orderOne, orderTwo));
console.log("deepEquals diff :", deepEquals(orderOne, orderThree));

// Where JSON.stringify disagrees.
console.log("JSON, key order  :", JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ b: 2, a: 1 }));
console.log("deep, key order  :", deepEquals({ a: 1, b: 2 }, { b: 2, a: 1 }));
console.log("JSON, undefined  :", JSON.stringify({ a: undefined }) === JSON.stringify({}));
console.log("deep, undefined  :", deepEquals({ a: undefined }, {}));
console.log("deep, NaN leaves :", deepEquals({ value: NaN }, { value: NaN }));

// The built-in check that ships with Node.
const assert = require("assert");
try {
  assert.deepStrictEqual(orderOne, orderThree);
} catch (error) {
  console.log("assert caught    :", error.code);
}

// ---- OUTPUT ----
// === identity    : false
// deepEquals same : true
// deepEquals diff : false
// JSON, key order  : false
// deep, key order  : true
// JSON, undefined  : true
// deep, undefined  : false
// deep, NaN leaves : true
// assert caught    : ERR_ASSERTION

// ---- ANSWER ----
// Walk the structure recursively comparing keys and values with Object.is;
// JSON.stringify is only a rough approximation.
