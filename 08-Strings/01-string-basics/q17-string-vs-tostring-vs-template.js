/* =============================================================
   08-Strings / 01-string-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What are the differences between String(value), value.toString() and `${value}` for converting to text?

// ---- EXPLANATION ----
// All three give the same text for a normal value, but the way you use them differs.
// String() is a function that can safely handle any value.
// .toString() is a method, so the value must have that method available, and
// it can also take a radix (base) argument, like binary.
// The trap is that writing 42.toString() directly on a number literal is a
// syntax error — you need parentheses or an extra dot.

// ---- CODE ----
const scoreValue = 42;

console.log("String() ->", String(scoreValue), "| typeof ->", typeof String(scoreValue));
console.log("toString() ->", scoreValue.toString());
console.log("template ->", `${scoreValue}`);
console.log("are all three the same? ->", String(scoreValue) === scoreValue.toString(), String(scoreValue) === `${scoreValue}`);
console.log("toString(2) binary ->", scoreValue.toString(2));
console.log("toString(16) hex ->", scoreValue.toString(16));
console.log("String() on an array ->", String([1, 2, 3]));
console.log("String() on an object ->", String({ id: 1 }));

// ---- OUTPUT ----
// String() -> 42 | typeof -> string
// toString() -> 42
// template -> 42
// are all three the same? -> true true
// toString(2) binary -> 101010
// toString(16) hex -> 2a
// String() on an array -> 1,2,3
// String() on an object -> [object Object]

// ---- ANSWER ----
// The result is the same, but String() is safe for any value while toString() supports a radix.
