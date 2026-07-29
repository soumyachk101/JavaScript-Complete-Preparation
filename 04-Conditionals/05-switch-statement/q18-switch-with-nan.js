/* =============================================================
   04-Conditionals / 05-switch-statement / Q18
   ============================================================= */

// ---- QUESTION ----
// What happens when you switch on NaN and one of the cases is also NaN?

// ---- EXPLANATION ----
// `NaN === NaN` is false, because NaN isn't even equal to itself.
// switch uses ===, so NaN will never match a case of NaN.
// Result: default always runs, or nothing runs at all.
// Fix: check separately with `Number.isNaN(value)` before the switch.

// ---- CODE ----
const parsedPrice = Number("abc");
console.log("parsedPrice =", parsedPrice);
console.log("NaN === NaN ->", NaN === NaN);

switch (parsedPrice) {
  case NaN:
    console.log("NaN case matched");
    break;
  case 0:
    console.log("zero case matched");
    break;
  default:
    console.log("no case matched -> default (NaN never matches)");
}

// Right way: catch NaN beforehand
if (Number.isNaN(parsedPrice)) {
  console.log("Caught with Number.isNaN() -> the input isn't a valid number");
} else {
  console.log("valid number:", parsedPrice);
}

// ---- OUTPUT ----
// parsedPrice = NaN
// NaN === NaN -> false
// no case matched -> default (NaN never matches)
// Caught with Number.isNaN() -> the input isn't a valid number

// ---- ANSWER ----
// NaN isn't even === to itself, so a case of NaN never matches.
// Check with Number.isNaN() before the switch.
