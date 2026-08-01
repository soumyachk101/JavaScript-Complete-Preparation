/* =============================================================
   03-Operators / 03-comparison / Q14
   ============================================================= */

// ---- QUESTION ----
// Is there any case where == is the better choice?

// ---- EXPLANATION ----
// Essentially one: "value == null", which is true for exactly null and undefined
// and false for every other value.
// It replaces "value === null || value === undefined" with a shorter form that
// most linters explicitly allow.
// This matters because a missing property gives undefined while a cleared field
// often gives null, and both mean "no value".
// Everywhere else use ===, because == will happily match "" with 0 and "0" with
// false.

// ---- CODE ----
const testValues = [null, undefined, 0, "", false, NaN, [], "text"];

for (const currentValue of testValues) {
  const longForm = currentValue === null || currentValue === undefined;
  console.log(
    String(JSON.stringify(currentValue)).padEnd(11),
    "| == null:", String(currentValue == null).padEnd(6),
    "| long form:", String(longForm).padEnd(6),
    "| same?", (currentValue == null) === longForm
  );
}

// Realistic use: a value of 0 must survive the "missing" check.
function describeTemperature(readingInCelsius) {
  if (readingInCelsius == null) return "no reading";
  return readingInCelsius + " degrees";
}

console.log(describeTemperature(0));
console.log(describeTemperature(null));
console.log(describeTemperature(undefined));
console.log(describeTemperature(-5));

// ---- OUTPUT ----
// null        | == null: true   | long form: true   | same? true
// undefined   | == null: true   | long form: true   | same? true
// 0           | == null: false  | long form: false  | same? true
// ""          | == null: false  | long form: false  | same? true
// false       | == null: false  | long form: false  | same? true
// null        | == null: false  | long form: false  | same? true
// []          | == null: false  | long form: false  | same? true
// "text"      | == null: false  | long form: false  | same? true
// 0 degrees
// no reading
// no reading
// -5 degrees

// ---- ANSWER ----
// Only "value == null" as a combined null/undefined check; use === everywhere
// else.
