/* =============================================================
   03-Operators / 03-comparison / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between == and ===?

// ---- EXPLANATION ----
// === (strict equality) returns true only when both operands have the same type
// AND the same value - no conversion happens.
// == (loose equality) converts the operands to a common type first, so "5" == 5
// and 0 == false are both true.
// Because the conversion rules are long and unintuitive, === is the default
// choice in every modern style guide.
// != and !== are the negations and follow exactly the same rules.

// ---- CODE ----
const comparisonPairs = [
  ["5", 5],
  [0, false],
  ["", false],
  [null, undefined],
  [1, true],
  ["abc", "abc"],
];

for (const [leftValue, rightValue] of comparisonPairs) {
  console.log(
    (JSON.stringify(leftValue) + " vs " + JSON.stringify(rightValue)).padEnd(22),
    "| == :", String(leftValue == rightValue).padEnd(5),
    "| ===:", leftValue === rightValue
  );
}

console.log('"5" != 5  :', "5" != 5);
console.log('"5" !== 5 :', "5" !== 5);

// ---- OUTPUT ----
// "5" vs 5               | == : true  | ===: false
// 0 vs false             | == : true  | ===: false
// "" vs false            | == : true  | ===: false
// null vs undefined      | == : true  | ===: false
// 1 vs true              | == : true  | ===: false
// "abc" vs "abc"         | == : true  | ===: true
// "5" != 5  : false
// "5" !== 5 : true

// ---- ANSWER ----
// === compares type and value with no conversion; == converts first, so prefer
// === everywhere.
