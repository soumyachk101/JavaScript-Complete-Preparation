/* =============================================================
   03-Operators / 03-comparison / Q04
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when numeric input arrives as a string?

// ---- EXPLANATION ----
// Values from forms, URLs, JSON and CSV files are strings. Relational operators
// convert them to numbers, so "20" >= 18 works - but == and === do not convert
// the same way, and + concatenates.
// The result is code that seems to work until one operator behaves differently
// from the others, producing a bug that only shows up on some inputs.
// Convert once at the boundary with Number() and validate with Number.isFinite,
// then work with real numbers everywhere inside.

// ---- CODE ----
const rawAge = "20";

console.log("rawAge >= 18   :", rawAge >= 18);
console.log("rawAge === 20  :", rawAge === 20);
console.log("rawAge == 20   :", rawAge == 20);
console.log("rawAge + 1     :", rawAge + 1);
console.log("rawAge - 1     :", rawAge - 1);

// Sorting string numbers gives the wrong order.
const stringPrices = ["100", "25", "9"];
console.log("sorted as strings:", [...stringPrices].sort());
console.log("sorted as numbers:", [...stringPrices].sort((left, right) => Number(left) - Number(right)));

// Convert once at the boundary.
function parseAge(rawValue) {
  const parsedValue = Number(rawValue);
  if (!Number.isFinite(parsedValue)) return null;
  return parsedValue;
}

for (const inputValue of ["20", "  7 ", "abc", "", "1e3"]) {
  console.log("parseAge(" + JSON.stringify(inputValue) + ") ->", parseAge(inputValue));
}

// ---- OUTPUT ----
// rawAge >= 18   : true
// rawAge === 20  : false
// rawAge == 20   : true
// rawAge + 1     : 201
// rawAge - 1     : 19
// sorted as strings: [ '100', '25', '9' ]
// sorted as numbers: [ '9', '25', '100' ]
// parseAge("20") -> 20
// parseAge("  7 ") -> 7
// parseAge("abc") -> null
// parseAge("") -> 0
// parseAge("1e3") -> 1000

// ---- ANSWER ----
// Numeric strings compare like numbers with < and > but not with === or +, so
// convert with Number() at the input boundary.
