/* =============================================================
   02-DataTypes / 02-numbers / Q17
   ============================================================= */

// ---- QUESTION ----
// What is BigInt and when do you need it?

// ---- EXPLANATION ----
// BigInt stores integers of any size exactly. You create one by writing n
// after the digits (123n) or calling BigInt(123).
// Use it for values past MAX_SAFE_INTEGER: large IDs, cryptography, precise
// counters. It holds integers only - no decimals - and it cannot be mixed with
// regular numbers in arithmetic.

// ---- CODE ----
const hugeNumber = 9007199254740993n;
const alsoHuge = BigInt("9007199254740993");

console.log("value:", hugeNumber, "| typeof:", typeof hugeNumber);
console.log("exact beyond the safe limit:", hugeNumber === alsoHuge);
console.log("bigint maths stays exact:", hugeNumber + 2n);
console.log("same maths as Number loses precision:", 9007199254740993 + 2);

console.log("10n == 10 :", 10n == 10);
console.log("10n === 10:", 10n === 10);

// ---- OUTPUT ----
// value: 9007199254740993n | typeof: bigint
// exact beyond the safe limit: true
// bigint maths stays exact: 9007199254740995n
// same maths as Number loses precision: 9007199254740994
// 10n == 10 : true
// 10n === 10: false

// ---- ANSWER ----
// An exact integer type with no size limit, written with an n suffix, for
// values past MAX_SAFE_INTEGER.
