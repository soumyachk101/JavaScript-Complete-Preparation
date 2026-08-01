/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you create a BigInt value, is it the same type as a regular
// Number, and what happens if you mix the two in arithmetic?

// ---- EXPLANATION ----
// A BigInt is created either with the `n` suffix on an integer literal
// (`123n`) or by calling `BigInt(123)`. It is a distinct primitive type
// from Number, made for integers larger than Number can represent exactly
// (beyond Number.MAX_SAFE_INTEGER). BigInt and Number cannot be mixed
// directly in arithmetic - `1n + 1` throws a TypeError - because implicitly
// converting one to the other could silently lose precision.

// ---- CODE ----
const bigIntViaSuffix = 123n;
const bigIntViaFunction = BigInt(123);

console.log("typeof 123n         ->", typeof bigIntViaSuffix);
console.log("typeof BigInt(123)  ->", typeof bigIntViaFunction);
console.log("123n === BigInt(123)?", bigIntViaSuffix === bigIntViaFunction);

const veryLargeBigInt = 9_007_199_254_740_993n;
console.log("BigInt beyond MAX_SAFE_INTEGER ->", veryLargeBigInt);

try {
  const brokenMix = 1n + 1;
  console.log("this line never runs:", brokenMix);
} catch (error) {
  console.log("mixing BigInt and Number throws:", error.message);
}

console.log("mixing works if both sides are BigInt:", 1n + 1n);

// ---- OUTPUT ----
// typeof 123n         -> bigint
// typeof BigInt(123)  -> bigint
// 123n === BigInt(123)? true
// BigInt beyond MAX_SAFE_INTEGER -> 9007199254740993n
// mixing BigInt and Number throws: Cannot mix BigInt and other types, use explicit conversions
// mixing works if both sides are BigInt: 2n

// ---- ANSWER ----
// `123n` or `BigInt(123)` create a BigInt, a type distinct from Number, and
// arithmetic mixing BigInt with Number throws instead of silently converting.
