/* =============================================================
   08-Strings / 04-transform-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the difference between the concat() method, the + operator and
// template literals when joining strings?

// ---- EXPLANATION ----
// All three produce the same joined string, and all three return a new value.
// concat() accepts many arguments at once, + is shorter, and template
// literals read best when values are mixed into surrounding text.
// The real difference is with non-strings: + will happily turn 1 + 2 into 3
// before any joining happens, while concat() converts its arguments to text.
// Trap: "1" + 2 + 3 gives "123" because the leftmost string makes the whole
// chain string concatenation instead of arithmetic.

// ---- CODE ----
const firstName = "Grace";
const lastName = "Hopper";

console.log("concat   ->", firstName.concat(" ", lastName));
console.log("plus     ->", firstName + " " + lastName);
console.log("template ->", `${firstName} ${lastName}`);

console.log("concat many args ->", "a".concat("b", "c", "d"));
console.log("numbers with plus   ->", 1 + 2 + 3);
console.log("string first        ->", "1" + 2 + 3);
console.log("concat with number  ->", "total: ".concat(42));

// ---- OUTPUT ----
// concat   -> Grace Hopper
// plus     -> Grace Hopper
// template -> Grace Hopper
// concat many args -> abcd
// numbers with plus   -> 6
// string first        -> 123
// concat with number  -> total: 42

// ---- ANSWER ----
// concat(), + and template literals all build a new string; + is the one
// that can do arithmetic first, which is where surprises come from.
