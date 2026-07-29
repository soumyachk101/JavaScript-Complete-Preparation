/* =============================================================
   02-DataTypes / 02-numbers / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is Number.isNaN() preferred over the global isNaN()?

// ---- EXPLANATION ----
// The global isNaN() first CONVERTS its argument to a number, so isNaN("abc")
// is true even though the string is not NaN itself. That makes it useless as a
// real check.
// Number.isNaN() does no conversion: it is true only when the value really is
// the NaN value. Also note NaN === NaN is false, so you cannot compare
// directly.

// ---- CODE ----
const testValues = ["abc", NaN, undefined, "42", null, true];

for (const currentValue of testValues) {
  console.log(
    String(currentValue).padEnd(10),
    "| global isNaN:", String(isNaN(currentValue)).padEnd(5),
    "| Number.isNaN:", Number.isNaN(currentValue)
  );
}

console.log("NaN === NaN:", NaN === NaN);
console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN));

// ---- OUTPUT ----
// abc        | global isNaN: true  | Number.isNaN: false
// NaN        | global isNaN: true  | Number.isNaN: true
// undefined  | global isNaN: true  | Number.isNaN: false
// 42         | global isNaN: false | Number.isNaN: false
// null       | global isNaN: false | Number.isNaN: false
// true       | global isNaN: false | Number.isNaN: false
// NaN === NaN: false
// Object.is(NaN, NaN): true

// ---- ANSWER ----
// Global isNaN converts first and gives false positives; Number.isNaN checks
// the actual value.
