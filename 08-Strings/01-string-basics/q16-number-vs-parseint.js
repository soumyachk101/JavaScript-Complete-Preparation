/* =============================================================
   08-Strings / 01-string-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Number("5") and parseInt("5") when the string is messy?

// ---- EXPLANATION ----
// Number() tries to convert the entire string, and gives NaN if there's
// even one extra character.
// parseInt() reads digits for as long as it can from the start, then
// discards the rest, and also truncates decimals.
// The trap is that Number("") gives 0 but parseInt("") gives NaN, and
// parseInt("12abc") silently gives 12, which can be mistaken for valid data.

// ---- CODE ----
const inputSamples = ["5", "12abc", "3.9", "", "  7  ", "abc"];

for (const sampleText of inputSamples) {
  console.log(
    "input ->", JSON.stringify(sampleText),
    "| Number ->", Number(sampleText),
    "| parseInt ->", parseInt(sampleText),
    "| parseFloat ->", parseFloat(sampleText)
  );
}

// ---- OUTPUT ----
// input -> "5" | Number -> 5 | parseInt -> 5 | parseFloat -> 5
// input -> "12abc" | Number -> NaN | parseInt -> 12 | parseFloat -> 12
// input -> "3.9" | Number -> 3.9 | parseInt -> 3 | parseFloat -> 3.9
// input -> "" | Number -> 0 | parseInt -> NaN | parseFloat -> NaN
// input -> "  7  " | Number -> 7 | parseInt -> 7 | parseFloat -> 7
// input -> "abc" | Number -> NaN | parseInt -> NaN | parseFloat -> NaN

// ---- ANSWER ----
// Number() needs the whole string to be valid or gives NaN; parseInt() takes leading digits and drops the rest.
