/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q08
   ============================================================= */

// ---- QUESTION ----
// Which lengths does the Array constructor reject, and what error does it throw?

// ---- EXPLANATION ----
// new Array(n) with a single number builds an empty array of length n.
// A valid length is a whole number from 0 up to 2**32 - 1, so a negative
// number or a fraction is a RangeError - the type is fine, the value is not.
// The trap is a length computed from arithmetic that can go negative, such as
// end - start on an empty result set.
// Array.of(-1) sidesteps the whole thing by treating the argument as an item.

// ---- CODE ----
console.log("new Array(3) length:", new Array(3).length);

try {
  const impossibleArray = new Array(-1);
  console.log("never reached:", impossibleArray.length);
} catch (error) {
  console.log("negative length threw:", error.name);
  console.log("constructor          :", error.constructor.name);
}

try {
  const fractionalArray = new Array(2.5);
  console.log("never reached:", fractionalArray.length);
} catch (error) {
  console.log("fractional length threw:", error.name);
}

console.log("Array.of(-1) is an item:", Array.of(-1));

// ---- OUTPUT ----
// new Array(3) length: 3
// negative length threw: RangeError
// constructor          : RangeError
// fractional length threw: RangeError
// Array.of(-1) is an item: [ -1 ]

// ---- ANSWER ----
// The Array constructor only accepts whole lengths from 0 to 2**32 - 1, and
// anything else - negative or fractional - throws a RangeError.
