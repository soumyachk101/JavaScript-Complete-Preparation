/* =============================================================
   14-Error-Handling / 07-defensive-code / Q10
   ============================================================= */

// ---- QUESTION ----
// Why guard arithmetic with Number.isFinite, and how is it different from the
// old global isFinite?

// ---- EXPLANATION ----
// Arithmetic in JavaScript never throws: a bad operand quietly yields NaN or
// Infinity, and that poison then spreads through every later calculation.
// Number.isFinite returns true only for a real number that is neither NaN nor
// Infinity, and it does no conversion at all.
// The global isFinite first coerces its argument, so isFinite("42") and
// isFinite(true) are both true - a guard that lets text straight through.

// ---- CODE ----
function averageOfTwo(firstValue, secondValue) {
  if (!Number.isFinite(firstValue) || !Number.isFinite(secondValue)) {
    return "refused: both values must be finite numbers";
  }
  return (firstValue + secondValue) / 2;
}

const valuePairs = [
  [10, 20],
  ["10", 20],
  [Number.POSITIVE_INFINITY, 20],
  [Number.NaN, 20],
];
for (const [firstValue, secondValue] of valuePairs) {
  console.log(String(firstValue), "and", String(secondValue), "->", averageOfTwo(firstValue, secondValue));
}

console.log("global isFinite('42') :", isFinite("42"));
console.log("Number.isFinite('42') :", Number.isFinite("42"));
console.log("global isFinite(true) :", isFinite(true));
console.log("Number.isFinite(true) :", Number.isFinite(true));

const poisonedTotal = 10 + Number.NaN;
console.log("NaN spreads silently  :", poisonedTotal, "and stays wrong:", poisonedTotal * 2);

// ---- OUTPUT ----
// 10 and 20 -> 15
// 10 and 20 -> refused: both values must be finite numbers
// Infinity and 20 -> refused: both values must be finite numbers
// NaN and 20 -> refused: both values must be finite numbers
// global isFinite('42') : true
// Number.isFinite('42') : false
// global isFinite(true) : true
// Number.isFinite(true) : false
// NaN spreads silently  : NaN and stays wrong: NaN

// ---- ANSWER ----
// Number.isFinite checks without converting, so it rejects NaN, Infinity and
// numeric strings; the global isFinite coerces first and lets "42" pass.
