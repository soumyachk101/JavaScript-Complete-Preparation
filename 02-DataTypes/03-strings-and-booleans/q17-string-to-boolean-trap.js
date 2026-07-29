/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q17
   ============================================================= */

// ---- QUESTION ----
// Why is the string "false" truthy, and how do you convert text like "false"
// into a real boolean?

// ---- EXPLANATION ----
// Truthiness only asks "is this a non-empty string?" - the CONTENT is
// irrelevant, so "false", "0" and "no" are all truthy.
// Data from HTML attributes, URLs and env variables arrives as text, so
// compare explicitly: value === "true", or map the accepted words yourself.

// ---- CODE ----
console.log('Boolean("false"):', Boolean("false"));
console.log('Boolean("0")    :', Boolean("0"));
console.log('Boolean("")     :', Boolean(""));

function textToBoolean(rawText) {
  const normalised = String(rawText).trim().toLowerCase();
  return normalised === "true" || normalised === "1" || normalised === "yes";
}

for (const currentText of ["true", "TRUE", "false", "1", "0", "yes", "maybe"]) {
  console.log(currentText.padEnd(6), "->", textToBoolean(currentText));
}

// ---- OUTPUT ----
// Boolean("false"): true
// Boolean("0")    : true
// Boolean("")     : false
// true   -> true
// TRUE   -> true
// false  -> false
// 1      -> true
// 0      -> false
// yes    -> true
// maybe  -> false

// ---- ANSWER ----
// Any non-empty string is truthy, so parse the text explicitly instead of
// relying on Boolean().
