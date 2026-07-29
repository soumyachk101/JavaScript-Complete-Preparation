/* =============================================================
   08-Strings / 06-regex-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What do the shorthand classes \d and \D stand for?

// ---- EXPLANATION ----
// \d is shorthand for [0-9] — a single digit. \D is the opposite, any
// character that is NOT a digit.
// The uppercase letter means the OPPOSITE — this rule is the same for
// \w/\W and \s/\S too.
// To match a whole number instead of a single digit, you need a
// quantifier: \d+.
// Trap: in a constructor you need "\\d", but in a literal /\d/ one backslash is enough.

// ---- CODE ----
const orderText = "order 42 ready";

console.log("each digit    ->", JSON.stringify(orderText.match(/\d/g)));
console.log("number chunk  ->", orderText.match(/\d+/)[0]);
console.log("non-digit run ->", JSON.stringify(orderText.match(/\D+/)[0]));
console.log("all non-digit runs ->", JSON.stringify(orderText.match(/\D+/g)));
console.log("\\d same as [0-9] ->", /\d+/.test("42") === /[0-9]+/.test("42"));
console.log("strip digits  ->", orderText.replace(/\d/g, "#"));

// ---- OUTPUT ----
// each digit    -> ["4","2"]
// number chunk  -> 42
// non-digit run -> "order "
// all non-digit runs -> ["order "," ready"]
// \d same as [0-9] -> true
// strip digits  -> order ## ready

// ---- ANSWER ----
// \d = [0-9] one digit, \D = any character that isn't a digit.
