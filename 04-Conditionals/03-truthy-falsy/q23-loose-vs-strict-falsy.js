/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q23
   ============================================================= */

// ---- QUESTION ----
// How do `==` and `===` behave differently when comparing the falsy values
// `0`, `""`, `null` and `undefined` against each other?

// ---- BEKKHA (Bangla) ----
// === type ar value dutoi mele - kono coercion nei.
// == age type convert kore, tar por value mele - ekhane-i confusion.
// 0 == "" -> true, 0 == false -> true, "" == false -> true.
// null == undefined -> true, kintu null == 0 -> false (null-er special rule).
// Tai "sob falsy value == diye soman" - ei dharona bhul.
// Ek matro bhalo obhyash: sob somoy === use koro, null check-e `== null` chhara.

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

console.log("=== (strict) shudhu nijer sathe true:");
for (let index = 0; index < falsyValues.length; index++) {
  console.log(" ", falsyLabels[index], "=== 0 ->", falsyValues[index] === 0);
}

console.log("Bishesh case gulo:");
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
// === (strict) shudhu nijer sathe true:
//   0 === 0 -> true
//   "" === 0 -> false
//   false === 0 -> false
//   null === 0 -> false
//   undefined === 0 -> false
// Bishesh case gulo:
//   null == undefined -> true
//   null === undefined -> false
//   null == 0 -> false
//   null == false -> false
//   undefined == 0 -> false

// ---- UTTOR (short answer) ----
// === kono coercion kore na, tai alada falsy value kokhono soman noy.
// == e 0, "" ar false ekay ekay soman, kintu null sudhu undefined-er sathe soman.
