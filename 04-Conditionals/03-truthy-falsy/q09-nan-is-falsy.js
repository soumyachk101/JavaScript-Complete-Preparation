/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is `NaN` falsy, and what is the safe way to detect a NaN result after a
// failed number conversion?

// ---- BEKKHA (Bangla) ----
// NaN mane "Not a Number" - kono failed number calculation-er result.
// NaN falsy, tai if (NaN) block chalabe na.
// Kintu NaN === NaN false! NaN nijer sathe-o soman noy.
// Tai comparison diye NaN dhora jay na, Number.isNaN() lagbe.
// Number("abc") -> NaN, ei rokom parse fail sob somoy check kora dorkar.

// ---- CODE ----
const badPrice = Number("abc");

console.log("badPrice =", badPrice);
console.log("Boolean(badPrice) =", Boolean(badPrice));
console.log("badPrice === NaN ->", badPrice === NaN);
console.log("Number.isNaN(badPrice) ->", Number.isNaN(badPrice));

if (badPrice) {
  console.log("Ei line ashbe na, karon NaN falsy");
} else {
  console.log("NaN falsy -> else block chollo");
}

const goodPrice = Number("250");
console.log("goodPrice =", goodPrice, "-> Number.isNaN =", Number.isNaN(goodPrice));

if (Number.isNaN(badPrice)) {
  console.log("Thik way -> parse fail hoyeche, user-ke bhalo number chaite hobe");
}

// ---- OUTPUT ----
// badPrice = NaN
// Boolean(badPrice) = false
// badPrice === NaN -> false
// Number.isNaN(badPrice) -> true
// NaN falsy -> else block chollo
// goodPrice = 250 -> Number.isNaN = false
// Thik way -> parse fail hoyeche, user-ke bhalo number chaite hobe

// ---- UTTOR (short answer) ----
// NaN falsy, tai if (NaN) block skip kore.
// NaN === NaN false, tai NaN dhorte sob somoy Number.isNaN() use koro.
