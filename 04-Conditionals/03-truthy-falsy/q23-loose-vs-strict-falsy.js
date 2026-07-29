/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q23
   ============================================================= */

// ---- QUESTION ----
// How do `==` and `===` behave differently when comparing the falsy values
// `0`, `""`, `null` and `undefined` against each other?

// ---- EXPLANATION ----
// === matches both type and value - no coercion at all.
// == converts types first, then matches values - this is where confusion starts.
// `0 == ""` -> true, `0 == false` -> true, `"" == false` -> true.
// `null == undefined` -> true, but `null == 0` -> false (null has a special rule).
// So the idea that "all falsy values are equal with ==" is wrong.
// The one good habit: always use ===, except `== null` for a null/undefined check.

// ---- CODE ----
const falsyLabels = ["0", '""', "false", "null", "undefined"];
const falsyValues = [0, "", false, null, undefined];

console.log("== (loose) table:");
for (let index = 0; index < falsyValues.length; index++) {
  const rowResults = [];
  for (let inner = 0; inner < falsyValues.length; inner++) {
    rowResults.push(falsyLabels[inner] + "=" + (falsyValues[index] == falsyValues[inner]));
  }
  console.log(" ", falsyLabels[index], "->", rowResults.join(" "));
}

console.log("=== (strict) is only true with itself:");
for (let index = 0; index < falsyValues.length; index++) {
  console.log(" ", falsyLabels[index], "=== 0 ->", falsyValues[index] === 0);
}

console.log("Special cases:");
console.log("  null == undefined ->", null == undefined);
console.log("  null === undefined ->", null === undefined);
console.log("  null == 0 ->", null == 0);
console.log("  null == false ->", null == false);
console.log("  undefined == 0 ->", undefined == 0);

// ---- OUTPUT ----
// == (loose) table:
//   0 -> 0=true ""=true false=true null=false undefined=false
//   "" -> 0=true ""=true false=true null=false undefined=false
//   false -> 0=true ""=true false=true null=false undefined=false
//   null -> 0=false ""=false false=false null=true undefined=true
//   undefined -> 0=false ""=false false=false null=true undefined=true
// === (strict) is only true with itself:
//   0 === 0 -> true
//   "" === 0 -> false
//   false === 0 -> false
//   null === 0 -> false
//   undefined === 0 -> false
// Special cases:
//   null == undefined -> true
//   null === undefined -> false
//   null == 0 -> false
//   null == false -> false
//   undefined == 0 -> false

// ---- ANSWER ----
// === does no coercion, so different falsy values are never equal with it.
// With ==, 0, "" and false are all equal to each other, but null is only equal to undefined.
