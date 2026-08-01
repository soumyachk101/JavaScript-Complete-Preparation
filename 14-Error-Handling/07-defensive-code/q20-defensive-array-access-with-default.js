/* =============================================================
   14-Error-Handling / 07-defensive-code / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you write a helper that reads an array index safely and returns a
// default value instead of `undefined` when the index is out of range?

// ---- EXPLANATION ----
// `array[index]` never throws for an out-of-range index - it just returns
// `undefined`, which then silently flows into the rest of the program looking
// like a legitimate "no value" rather than a clear signal that the index was
// wrong.
// A small `getAt(array, index, fallbackValue)` helper centralises the bounds
// check and lets every call site choose its own sensible fallback, instead of
// every caller repeating the same `index >= 0 && index < array.length` check.
// The trap: `undefined` and a real "empty" value (like `0` or `""`) can look
// the same to code further down the line - a named fallback makes the intent
// explicit.

// ---- CODE ----
function getAt(array, index, fallbackValue) {
  if (index < 0 || index >= array.length) {
    return fallbackValue;
  }
  return array[index];
}

const weeklyTemperatures = [21, 23, 19];

console.log("index 1        :", getAt(weeklyTemperatures, 1, "unknown"));
console.log("index 10 (oob) :", getAt(weeklyTemperatures, 10, "unknown"));
console.log("plain access   :", weeklyTemperatures[10]);
console.log("plain === undefined?", weeklyTemperatures[10] === undefined);

// ---- OUTPUT ----
// index 1        : 23
// index 10 (oob) : unknown
// plain access   : undefined
// plain === undefined? true

// ---- ANSWER ----
// A getAt(array, index, fallback) helper turns a silent out-of-range
// undefined into an explicit, named default value.
