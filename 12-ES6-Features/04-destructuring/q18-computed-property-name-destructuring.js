/* =============================================================
   12-ES6-Features / 04-destructuring / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you destructure a property whose key name is only known at runtime,
// stored in a variable?

// ---- EXPLANATION ----
// Wrapping the key in square brackets inside the pattern - [keyVariable]: name
// - tells JavaScript to evaluate keyVariable first and use its value as the
// property name to look up, exactly like computed keys in an object literal.
// A computed key in a pattern is always a rename in disguise: since the key is
// an expression, not an identifier, you must supply the binding name after the
// colon - there is no shorthand form.
// This exists for the same reason bracket property access (obj[key]) exists -
// sometimes the property name is data, not something you can spell out at
// write time.
// The trap is forgetting the colon and binding name; [keyVariable] alone is not
// valid inside a destructuring pattern.

// ---- CODE ----
const quarterlyScores = { score: 87, bonus: 12, penalty: 3 };
const fieldToRead = "score";

// old way - bracket property access with a variable key
const oldValue = quarterlyScores[fieldToRead];
console.log("old way:", oldValue);

// new way - computed property name in a destructuring pattern
const { [fieldToRead]: scoreValue } = quarterlyScores;
console.log("new way:", scoreValue);

// the computed expression can be anything, not just a plain variable
function bonusFieldName() {
  return "bonus";
}
const { [bonusFieldName()]: bonusValue } = quarterlyScores;
console.log("computed from a function call:", bonusValue);

// combine it with a default for a key that might not exist
const missingFieldName = "streak";
const { [missingFieldName]: streakValue = 0 } = quarterlyScores;
console.log("computed key with default:", streakValue);

// pulling several dynamic keys from an array of field names
const fieldsToExtract = ["penalty", "score"];
const [firstFieldName, secondFieldName] = fieldsToExtract;
const { [firstFieldName]: firstFieldValue, [secondFieldName]: secondFieldValue } = quarterlyScores;
console.log("two computed keys:", firstFieldValue, secondFieldValue);

// ---- OUTPUT ----
// old way: 87
// new way: 87
// computed from a function call: 12
// computed key with default: 0
// two computed keys: 3 87

// ---- ANSWER ----
// Wrap the key expression in brackets - { [keyVariable]: bindingName } - to
// look up a property whose name lives in a variable or comes from any
// expression; a binding name after the colon is required, there is no
// shorthand.
