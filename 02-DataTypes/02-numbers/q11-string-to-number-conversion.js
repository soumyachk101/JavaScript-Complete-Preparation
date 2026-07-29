/* =============================================================
   02-DataTypes / 02-numbers / Q11
   ============================================================= */

// ---- QUESTION ----
// What are the different ways to turn a string into a number, and how do they
// differ?

// ---- EXPLANATION ----
// Number() and unary + are strict: the WHOLE string must be numeric or you get
// NaN. Empty string becomes 0.
// parseInt() and parseFloat() are lenient: they read from the start and stop
// at the first character that does not fit, so "42px" becomes 42.
// Use Number() for validated input, parseInt for messy text like CSS values.

// ---- CODE ----
const testInputs = ["42", "42px", "3.9kg", "", "  7  ", "abc"];

for (const currentInput of testInputs) {
  console.log(
    JSON.stringify(currentInput).padEnd(9),
    "Number:", String(Number(currentInput)).padEnd(6),
    "parseInt:", String(parseInt(currentInput, 10)).padEnd(6),
    "parseFloat:", parseFloat(currentInput)
  );
}

// ---- OUTPUT ----
// "42"      Number: 42     parseInt: 42     parseFloat: 42
// "42px"    Number: NaN    parseInt: 42     parseFloat: 42
// "3.9kg"   Number: NaN    parseInt: 3      parseFloat: 3.9
// ""        Number: 0      parseInt: NaN    parseFloat: NaN
// "  7  "   Number: 7      parseInt: 7      parseFloat: 7
// "abc"     Number: NaN    parseInt: NaN    parseFloat: NaN

// ---- ANSWER ----
// Number() and + are strict (whole string must be numeric, "" becomes 0);
// parseInt/parseFloat read as far as they can.
