/* =============================================================
   08-Strings / 01-string-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What are the differences between String(value), value.toString() and `${value}` for converting to text?

// ---- BEKKHA (Bangla) ----
// Tin-tai same text dey normal value-r jonno, kintu use korar niyom alada.
// String() ekta function, jekono value niye safe bhabe kaj kore.
// .toString() method, tai value-r upor method thakte hobe, ar eta radix
// mane base niye kaj korte pare, jemon binary.
// Trap holo: number literal-e sorasori 42.toString() likhle syntax error,
// bracket ba extra dot lage.

// ---- CODE ----
const scoreValue = 42;

console.log("String() ->", String(scoreValue), "| typeof ->", typeof String(scoreValue));
console.log("toString() ->", scoreValue.toString());
console.log("template ->", `${scoreValue}`);
console.log("tin-tai same? ->", String(scoreValue) === scoreValue.toString(), String(scoreValue) === `${scoreValue}`);
console.log("toString(2) binary ->", scoreValue.toString(2));
console.log("toString(16) hex ->", scoreValue.toString(16));
console.log("array-e String() ->", String([1, 2, 3]));
console.log("object-e String() ->", String({ id: 1 }));

// ---- OUTPUT ----
// String() -> 42 | typeof -> string
// toString() -> 42
// template -> 42
// tin-tai same? -> true true
// toString(2) binary -> 101010
// toString(16) hex -> 2a
// array-e String() -> 1,2,3
// object-e String() -> [object Object]

// ---- UTTOR (short answer) ----
// Result same, kintu String() sob value-r jonno safe ar toString() radix support kore.
