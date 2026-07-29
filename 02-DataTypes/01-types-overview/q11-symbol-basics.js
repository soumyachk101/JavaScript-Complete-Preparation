/* =============================================================
   02-DataTypes / 01-types-overview / Q11
   ============================================================= */

// ---- QUESTION ----
// What is a Symbol and where is it actually used?

// ---- EXPLANATION ----
// Symbol() creates a value that is guaranteed unique - two symbols with the
// same description are still different values.
// Its main job is object keys that can never clash with someone else's key,
// and the built-in symbols like Symbol.iterator that let your object work
// with for...of.

// ---- CODE ----
const firstId = Symbol("id");
const secondId = Symbol("id");

console.log("same description, still different?", firstId === secondId);
console.log("description:", firstId.description);

const userRecord = { name: "Soumya" };
userRecord[firstId] = 101;

console.log("normal keys only:", Object.keys(userRecord));
console.log("symbol key value:", userRecord[firstId]);
console.log("JSON ignores symbols:", JSON.stringify(userRecord));

// ---- OUTPUT ----
// same description, still different? false
// description: id
// normal keys only: [ 'name' ]
// symbol key value: 101
// JSON ignores symbols: {"name":"Soumya"}

// ---- ANSWER ----
// A guaranteed-unique value, used for collision-free object keys and built-in
// hooks like Symbol.iterator.
