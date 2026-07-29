/* =============================================================
   02-DataTypes / 02-numbers / Q13
   ============================================================= */

// ---- QUESTION ----
// What are the ways to turn a number into a string?

// ---- EXPLANATION ----
// String(value) is the safest - it also handles null and undefined without
// throwing. value.toString() works but throws on null/undefined, and it can
// take a base: (255).toString(2) gives binary.
// value + "" works too but reads like an accident; template literals are the
// clearest choice inside text.

// ---- CODE ----
const priceValue = 255;

console.log("String()   :", String(priceValue), "|", typeof String(priceValue));
console.log("toString() :", priceValue.toString());
console.log("binary     :", priceValue.toString(2));
console.log("hex        :", priceValue.toString(16));
console.log('plus ""    :', priceValue + "");
console.log("template   :", `${priceValue}`);

try {
  console.log(null.toString());
} catch (error) {
  console.log("null.toString():", error.constructor.name);
}
console.log("String(null) is safe:", String(null));

// ---- OUTPUT ----
// String()   : 255 | string
// toString() : 255
// binary     : 11111111
// hex        : ff
// plus ""    : 255
// template   : 255
// null.toString(): TypeError
// String(null) is safe: null

// ---- ANSWER ----
// String() is safest, toString() adds base conversion but throws on
// null/undefined, and template literals read best inside text.
