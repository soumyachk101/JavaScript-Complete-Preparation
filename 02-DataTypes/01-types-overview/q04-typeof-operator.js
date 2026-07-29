/* =============================================================
   02-DataTypes / 01-types-overview / Q04
   ============================================================= */

// ---- QUESTION ----
// What does the typeof operator return, and what is special about it?

// ---- EXPLANATION ----
// It returns the type name as a STRING, so typeof 5 gives "number", not the
// type itself.
// Its unique power: typeof never throws on an undeclared variable, it just
// returns "undefined". Every other way of touching an undeclared name throws
// a ReferenceError, which makes typeof the safe existence check.

// ---- CODE ----
console.log("typeof 5:", typeof 5, "| result type:", typeof typeof 5);

console.log("undeclared with typeof:", typeof neverDeclaredVariable);

try {
  console.log(neverDeclaredVariable);
} catch (error) {
  console.log("undeclared without typeof:", error.constructor.name);
}

// ---- OUTPUT ----
// typeof 5: number | result type: string
// undeclared with typeof: undefined
// undeclared without typeof: ReferenceError

// ---- ANSWER ----
// It returns the type name as a string, and it is the only safe way to touch
// a variable that may not exist.
