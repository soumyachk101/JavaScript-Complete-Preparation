/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q13
   ============================================================= */

// ---- QUESTION ----
// Do && and || return booleans?

// ---- EXPLANATION ----
// No - they return one of the ORIGINAL operands.
// || returns the first truthy value, or the last value if none are truthy.
// && returns the first falsy value, or the last value if none are falsy.
// That is exactly what makes `value || "default"` work as a fallback.

// ---- CODE ----
console.log('"" || "default"   :', "" || "default");
console.log('"a" || "b"        :', "a" || "b");
console.log("0 || null         :", 0 || null);

console.log('"a" && "b"        :', "a" && "b");
console.log("0 && \"b\"          :", 0 && "b");
console.log("null && anything  :", null && "unreachable");

console.log("type of result:", typeof ("" || "default"));

// ---- OUTPUT ----
// "" || "default"   : default
// "a" || "b"        : a
// 0 || null         : null
// "a" && "b"        : b
// 0 && "b"          : 0
// null && anything  : null
// type of result: string

// ---- ANSWER ----
// No - they return an operand: || the first truthy, && the first falsy (or the
// last value either way).
