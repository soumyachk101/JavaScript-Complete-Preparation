/* =============================================================
   03-Operators / 04-logical-and-others / Q12
   ============================================================= */

// ---- QUESTION ----
// What do ! and !! do, and why is !! the standard way to force a boolean?

// ---- EXPLANATION ----
// ! converts its operand to boolean and then flips it - so !value is always a
// real boolean, just the opposite truthiness of value.
// !! applies ! twice: the first ! produces the flipped boolean, the second !
// flips it back, leaving the ORIGINAL truthiness but now as a genuine true or
// false instead of some arbitrary truthy/falsy value.
// This is the idiomatic way to coerce any value to boolean without writing
// Boolean(value), and it is common in conditions, props, and console logging.

// ---- CODE ----
const sampleValues = [0, 1, "", "hi", null, undefined, NaN, [], {}];
const labelFor = (value) => (Number.isNaN(value) ? "NaN" : JSON.stringify(value) ?? "undefined");

for (const value of sampleValues) {
  console.log(
    labelFor(value).padEnd(6),
    "| !  :", !value,
    "| !! :", !!value,
    "| Boolean():", Boolean(value)
  );
}

// !! and Boolean() always agree.
console.log("!! matches Boolean() for every case above");

// A typical use: normalising a maybe-value into a real flag.
function hasDiscount(couponCode) {
  return !!couponCode;
}
console.log("hasDiscount('SAVE10'):", hasDiscount("SAVE10"));
console.log("hasDiscount(undefined):", hasDiscount(undefined));

// ---- OUTPUT ----
// 0      | !  : true | !! : false | Boolean(): false
// 1      | !  : false | !! : true | Boolean(): true
// ""     | !  : true | !! : false | Boolean(): false
// "hi"   | !  : false | !! : true | Boolean(): true
// null   | !  : true | !! : false | Boolean(): false
// undefined | !  : true | !! : false | Boolean(): false
// NaN    | !  : true | !! : false | Boolean(): false
// []     | !  : false | !! : true | Boolean(): true
// {}     | !  : false | !! : true | Boolean(): true
// !! matches Boolean() for every case above
// hasDiscount('SAVE10'): true
// hasDiscount(undefined): false

// ---- ANSWER ----
// ! flips the boolean coercion of a value; !! flips it twice to land back on a
// real true/false with the original truthiness - the standard boolean cast.
