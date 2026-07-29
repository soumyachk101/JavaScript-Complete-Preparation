/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you deliberately convert values to strings and back?

// ---- EXPLANATION ----
// String(value) handles everything including null and undefined. Number(value)
// converts back, giving NaN when the text is not fully numeric.
// Template literals convert automatically, which is why `${value}` is the
// clearest way to build text out of mixed data.

// ---- CODE ----
const values = [42, true, null, undefined, [1, 2], { a: 1 }];

for (const currentValue of values) {
  console.log(
    String(currentValue).padEnd(16),
    "| back to number:", Number(String(currentValue))
  );
}

console.log("template literal:", `value is ${42} and ${true}`);

// ---- OUTPUT ----
// 42               | back to number: 42
// true             | back to number: NaN
// null             | back to number: NaN
// undefined        | back to number: NaN
// 1,2              | back to number: NaN
// [object Object]  | back to number: NaN
// template literal: value is 42 and true

// ---- ANSWER ----
// String() converts anything safely, Number() converts back (NaN on failure),
// and template literals convert automatically.
