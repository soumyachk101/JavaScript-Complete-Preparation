/* =============================================================
   02-DataTypes / 01-types-overview / Q14
   ============================================================= */

// ---- QUESTION ----
// What is the difference between type conversion and type coercion?

// ---- EXPLANATION ----
// Conversion is explicit: you call Number(), String() or Boolean() yourself
// and the intent is obvious in the code.
// Coercion is implicit: JavaScript converts silently to make an operator work,
// which is where "5" - 2 gives 3 but "5" + 2 gives "52".
// Prefer explicit conversion; it costs one function call and saves hours.

// ---- CODE ----
const inputFromForm = "25";

// Explicit conversion:
const convertedAge = Number(inputFromForm);
console.log("explicit:", convertedAge, "|", typeof convertedAge);

// Implicit coercion:
console.log('"5" - 2 :', "5" - 2, "| type:", typeof ("5" - 2));
console.log('"5" + 2 :', "5" + 2, "| type:", typeof ("5" + 2));
console.log("true + 1:", true + 1);
console.log("[] + {} :", [] + {});

// ---- OUTPUT ----
// explicit: 25 | number
// "5" - 2 : 3 | type: number
// "5" + 2 : 52 | type: string
// true + 1: 2
// [] + {} : [object Object]

// ---- ANSWER ----
// Conversion is you calling Number/String/Boolean; coercion is JavaScript
// converting silently for an operator.
