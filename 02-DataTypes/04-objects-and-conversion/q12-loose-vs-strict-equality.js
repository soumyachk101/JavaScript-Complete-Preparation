/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q12
   ============================================================= */

// ---- QUESTION ----
// When is == acceptable instead of ===?

// ---- EXPLANATION ----
// Essentially one case: value == null, which is true for both null and
// undefined and false for everything else - a compact "is this missing?" test.
// Everywhere else use ===, because == converts types and produces results like
// "" == 0 being true.

// ---- CODE ----
const testValues = [null, undefined, 0, "", false, NaN];

for (const currentValue of testValues) {
  console.log(
    String(currentValue).padEnd(10),
    "| == null:", String(currentValue == null).padEnd(5),
    "| === null:", currentValue === null
  );
}

console.log('"" == 0   :', "" == 0);
console.log('"" === 0  :', "" === 0);
console.log('"5" == 5  :', "5" == 5);
console.log('"5" === 5 :', "5" === 5);

// ---- OUTPUT ----
// null       | == null: true  | === null: true
// undefined  | == null: true  | === null: false
// 0          | == null: false | === null: false
//            | == null: false | === null: false
// false      | == null: false | === null: false
// NaN        | == null: false | === null: false
// "" == 0   : true
// "" === 0  : false
// "5" == 5  : true
// "5" === 5 : false

// ---- ANSWER ----
// Only for `value == null` as a combined null/undefined check; use === in every
// other case.
