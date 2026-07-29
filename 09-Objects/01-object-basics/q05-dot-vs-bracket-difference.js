/* =============================================================
   09-Objects / 01-object-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the real difference between dot notation and bracket notation?

// ---- EXPLANATION ----
// With dot notation the name is LITERAL, with bracket notation the name is
// an EXPRESSION.
// So obj.field means the key named "field", but obj[field] means the
// value of the variable field is being used as the key. This is the
// biggest trap for beginners.
// Also, a key that isn't a valid identifier (with spaces, dashes) can only
// be accessed with brackets.

// ---- CODE ----
const settingsMap = {
  theme: "dark",
  field: "this is the literal field key",
};

const field = "theme";

console.log("settingsMap.field  ->", settingsMap.field);
console.log("settingsMap[field] ->", settingsMap[field]);
console.log("are they the same? ->", settingsMap.field === settingsMap[field]);

// ---- OUTPUT ----
// settingsMap.field  -> this is the literal field key
// settingsMap[field] -> dark
// are they the same? -> false

// ---- ANSWER ----
// Dot treats the name as literal, bracket evaluates an expression to form the key.
