/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q04
   ============================================================= */

// ---- QUESTION ----
// How can you make a large number literal easier to read in source code, and
// does it change the number's actual value?

// ---- EXPLANATION ----
// Numeric separators let you put underscores `_` between digits in a number
// literal purely for human readability, e.g. `1_000_000` instead of
// `1000000`. The JavaScript engine strips the underscores when parsing, so
// the resulting number is identical either way - this is cosmetic only, it
// does not affect precision, type, or storage. Trap: underscores cannot be
// placed at the very start/end of the literal or next to a decimal point.

// ---- CODE ----
const oneMillionWithSeparators = 1_000_000;
const oneMillionPlain = 1000000;

console.log("with separators:", oneMillionWithSeparators);
console.log("plain          :", oneMillionPlain);
console.log("strictly equal?", oneMillionWithSeparators === oneMillionPlain);

const creditCardLikeNumber = 1_234_5678_9012_3456n === 1234567890123456n;
console.log("also works with BigInt literals, equal?", creditCardLikeNumber);

const preciseDecimal = 3.14_159;
console.log("also works after a decimal point:", preciseDecimal);

// ---- OUTPUT ----
// with separators: 1000000
// plain          : 1000000
// strictly equal? true
// also works with BigInt literals, equal? true
// also works after a decimal point: 3.14159

// ---- ANSWER ----
// `_` inside a numeric literal is a purely visual grouping aid removed at
// parse time; `1_000_000` and `1000000` are the exact same value.
