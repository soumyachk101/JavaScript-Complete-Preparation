/* =============================================================
   08-Strings / 01-string-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// What is the difference between Number("5") and parseInt("5") when the string is messy?

// ---- BEKKHA (Bangla) ----
// Number() puro string-take convert korar chesta kore, ektu-o extra
// character thakle NaN dey.
// parseInt() shuru theke jotokkhon digit pay totokkhon pore, tarpor
// baki ta feled dey, ar decimal-o kete dey.
// Trap holo: Number("") dey 0 kintu parseInt("") dey NaN, ar
// parseInt("12abc") chup chap 12 dey jeta valid data bole bhrom hoy.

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

// ---- UTTOR (short answer) ----
// Number() puro string chay noyto NaN; parseInt() shuru-r digit tuku niye baki chhere dey.
