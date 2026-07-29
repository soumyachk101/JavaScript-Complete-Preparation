/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q07
   ============================================================= */

// ---- QUESTION ----
// What is the complete list of falsy values in JavaScript?

// ---- EXPLANATION ----
// Exactly eight: false, 0, -0, 0n, "" (empty string), null, undefined and NaN.
// Everything else in the language is truthy - including empty arrays, empty
// objects, the string "0" and the string "false".
// Memorise these eight and every if-condition surprise disappears.

// ---- CODE ----
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];

console.log("the eight falsy values:");
for (const currentValue of falsyValues) {
  console.log("  ", String(currentValue).padEnd(10), "->", Boolean(currentValue));
}

console.log("commonly mistaken as falsy:");
for (const currentValue of [[], {}, "0", "false", " ", -1]) {
  console.log("  ", JSON.stringify(currentValue).padEnd(10), "->", Boolean(currentValue));
}

// ---- OUTPUT ----
// the eight falsy values:
//    false      -> false
//    0          -> false
//    0          -> false
//    0          -> false
//               -> false
//    null       -> false
//    undefined  -> false
//    NaN        -> false
// commonly mistaken as falsy:
//    []         -> true
//    {}         -> true
//    "0"        -> true
//    "false"    -> true
//    " "        -> true
//    -1         -> true

// ---- ANSWER ----
// false, 0, -0, 0n, "", null, undefined, NaN - everything else, including []
// and {}, is truthy.
