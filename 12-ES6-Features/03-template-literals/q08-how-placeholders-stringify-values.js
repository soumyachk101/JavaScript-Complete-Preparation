/* =============================================================
   12-ES6-Features / 03-template-literals / Q08
   ============================================================= */

// ---- QUESTION ----
// How does a placeholder convert objects, arrays, null and undefined to text,
// and why is that a trap?

// ---- EXPLANATION ----
// A placeholder always calls the standard string conversion on its value.
// A plain object has no useful conversion, so it becomes the useless
// [object Object]; an array joins its items with commas and flattens nested
// arrays; null and undefined print as the literal words null and undefined.
// The trap is that none of this throws, so a broken message ships silently -
// you only find out when a user reads [object Object] or "undefined".
// Use JSON.stringify for objects and a real default for missing values.

// ---- CODE ----
const userRecord = { name: "Ada", role: "engineer" };
const scores = [10, 20, 30];
const nestedScores = [[1, 2], [3, 4]];
const nothing = null;
let missingValue;

console.log(`object   : ${userRecord}`);
console.log(`array    : ${scores}`);
console.log(`nested   : ${nestedScores}`);
console.log(`null     : ${nothing}`);
console.log(`undefined: ${missingValue}`);

console.log(`fixed object : ${JSON.stringify(userRecord)}`);
console.log(`fixed missing: ${missingValue ?? "not provided"}`);

// ---- OUTPUT ----
// object   : [object Object]
// array    : 10,20,30
// nested   : 1,2,3,4
// null     : null
// undefined: undefined
// fixed object : {"name":"Ada","role":"engineer"}
// fixed missing: not provided

// ---- ANSWER ----
// Placeholders use plain string conversion, so objects turn into
// [object Object] and arrays into comma lists; reach for JSON.stringify or a
// default instead.
