/* =============================================================
   02-DataTypes / 01-types-overview / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you check that a value is really a usable number?

// ---- EXPLANATION ----
// typeof value === "number" is not enough, because NaN and Infinity both pass
// that test and both break arithmetic.
// Number.isFinite(value) is the honest check: it is true only for real,
// finite numbers, and it does not convert strings first.

// ---- CODE ----
const testValues = [42, "42", NaN, Infinity, null, undefined, true];

for (const currentValue of testValues) {
  const looksLikeNumber = typeof currentValue === "number";
  const trulyUsable = Number.isFinite(currentValue);
  console.log(
    String(currentValue).padEnd(10),
    "| typeof number:", String(looksLikeNumber).padEnd(5),
    "| isFinite:", trulyUsable
  );
}

// ---- OUTPUT ----
// 42         | typeof number: true  | isFinite: true
// 42         | typeof number: false | isFinite: false
// NaN        | typeof number: true  | isFinite: false
// Infinity   | typeof number: true  | isFinite: false
// null       | typeof number: false | isFinite: false
// undefined  | typeof number: false | isFinite: false
// true       | typeof number: false | isFinite: false

// ---- ANSWER ----
// Use Number.isFinite() - typeof also accepts NaN and Infinity.
