/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q12
   ============================================================= */

// ---- QUESTION ----
// Is the BigInt value `0n` falsy, and how does BigInt behave in comparisons
// against the normal number `0`?

// ---- BEKKHA (Bangla) ----
// BigInt holo boro integer rakhar type, likha hoy shongkhar pore n diye: 0n, 42n.
// 0n falsy, ar baki sob BigInt (1n, -5n) truthy - number-er motoi niyom.
// 0n == 0 -> true (loose equality value compare kore).
// 0n === 0 -> false, karon type alada: bigint vs number.
// BigInt ar number mix kore + - * korle TypeError hoy, tai savdhan.

// ---- CODE ----
const zeroBigInt = 0n;
const bigCount = 42n;

console.log("zeroBigInt =", zeroBigInt, "-> typeof:", typeof zeroBigInt);
console.log("Boolean(zeroBigInt) =", Boolean(zeroBigInt));
console.log("Boolean(bigCount) =", Boolean(bigCount));

if (zeroBigInt) {
  console.log("Ei line ashbe na");
} else {
  console.log("0n falsy -> else block chollo");
}

console.log("0n == 0 ->", zeroBigInt == 0);
console.log("0n === 0 ->", zeroBigInt === 0);

try {
  const mixedResult = bigCount + 1;
  console.log("mixedResult =", mixedResult);
} catch (mixError) {
  console.log("BigInt + Number kora jay na ->", mixError.name + ":", mixError.message);
}

console.log("Thik way -> bigCount + 1n =", bigCount + 1n);

// ---- OUTPUT ----
// zeroBigInt = 0n -> typeof: bigint
// Boolean(zeroBigInt) = false
// Boolean(bigCount) = true
// 0n falsy -> else block chollo
// 0n == 0 -> true
// 0n === 0 -> false
// BigInt + Number kora jay na -> TypeError: Cannot mix BigInt and other types, use explicit conversions
// Thik way -> bigCount + 1n = 43n

// ---- UTTOR (short answer) ----
// 0n falsy, baki sob BigInt truthy.
// 0n == 0 true kintu 0n === 0 false, ar BigInt-Number mix korle TypeError.
