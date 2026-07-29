/* =============================================================
   08-Strings / 03-extract-and-slice / Q04
   ============================================================= */

// ---- QUESTION ----
// What does a negative start index mean in slice?

// ---- BEKKHA (Bangla) ----
// Negative start mane shesh theke ginti kora. -1 mane last character,
// -3 mane shesh theke tin number character.
// Internally JS eta string.length + start kore niye ney.
// Eta shudhu slice-e kaj kore, substring-e KAJ KORE NA - sei trap ta mone rekho.

// ---- CODE ----
const orderCode = "ORD-2024-991";

console.log("string length ->", orderCode.length);
console.log("slice(-3) ->", orderCode.slice(-3));
console.log("slice(-8) ->", orderCode.slice(-8));
console.log("same as slice(length - 3) ->", orderCode.slice(orderCode.length - 3));

// ---- OUTPUT ----
// string length -> 12
// slice(-3) -> 991
// slice(-8) -> 2024-991
// same as slice(length - 3) -> 991

// ---- UTTOR (short answer) ----
// Negative start = shesh theke ginti; -3 mane shesh 3 ta character.
