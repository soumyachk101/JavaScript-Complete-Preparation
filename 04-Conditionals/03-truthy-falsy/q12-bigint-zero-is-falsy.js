/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q12
   ============================================================= */

// ---- QUESTION ----
// Is the BigInt value `0n` falsy, and how does BigInt behave in comparisons
// against the normal number `0`?

// ---- EXPLANATION ----
// BigInt is a type for holding large integers, written with an n after the number: 0n, 42n.
// 0n is falsy, and every other BigInt (1n, -5n) is truthy - same rule as numbers.
// `0n == 0` -> true (loose equality compares values).
// `0n === 0` -> false, because the types differ: bigint vs number.
// Mixing BigInt and number with + - * throws a TypeError, so be careful.

// ---- CODE ----
const zeroBigInt = 0n;
const bigCount = 42n;

console.log("zeroBigInt =", zeroBigInt, "-> typeof:", typeof zeroBigInt);
console.log("Boolean(zeroBigInt) =", Boolean(zeroBigInt));
console.log("Boolean(bigCount) =", Boolean(bigCount));

if (zeroBigInt) {
  console.log("This line won't print");
} else {
  console.log("0n is falsy -> else block ran");
}

console.log("0n == 0 ->", zeroBigInt == 0);
console.log("0n === 0 ->", zeroBigInt === 0);

try {
  const mixedResult = bigCount + 1;
  console.log("mixedResult =", mixedResult);
} catch (mixError) {
  console.log("Can't mix BigInt and Number ->", mixError.name + ":", mixError.message);
}

console.log("Correct way -> bigCount + 1n =", bigCount + 1n);

// ---- OUTPUT ----
// zeroBigInt = 0n -> typeof: bigint
// Boolean(zeroBigInt) = false
// Boolean(bigCount) = true
// 0n is falsy -> else block ran
// 0n == 0 -> true
// 0n === 0 -> false
// Can't mix BigInt and Number -> TypeError: Cannot mix BigInt and other types, use explicit conversions
// Correct way -> bigCount + 1n = 43n

// ---- ANSWER ----
// 0n is falsy, every other BigInt is truthy.
// 0n == 0 is true but 0n === 0 is false, and mixing BigInt with Number throws a TypeError.
