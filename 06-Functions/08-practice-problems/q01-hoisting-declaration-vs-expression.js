/* =============================================================
   06-Functions / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// What does this program print when a function declaration and a function
// expression are both used before the line where they are written, and why?

// ---- BEKKHA (Bangla) ----
// Function declaration purota hoist hoy, tai definition er age o call kora jay.
// Kintu `var expressionGreeting = function(){}` er khetre sudhu `var` name ta
// hoist hoy, value ny -> tai age typeof dile "undefined" ashe.
// Common bug: student mone kore sob function hoist hoy, tar por call korle
// "is not a function" TypeError khay.
// Mone rakho: declaration = name + body hoist, expression = sudhu name hoist.

// ---- CODE ----
console.log("typeof declaredGreeting ->", typeof declaredGreeting);
console.log("typeof expressionGreeting ->", typeof expressionGreeting);

try {
  expressionGreeting();
} catch (error) {
  console.log("caught:", error.message);
}

function declaredGreeting() {
  return "hello from declaration";
}

var expressionGreeting = function () {
  return "hello from expression";
};

console.log(declaredGreeting());
console.log(expressionGreeting());

// ---- OUTPUT ----
// typeof declaredGreeting -> function
// typeof expressionGreeting -> undefined
// caught: expressionGreeting is not a function
// hello from declaration
// hello from expression

// ---- UTTOR (short answer) ----
// Declaration age theke ready, expression assignment line na pouchano porjonto undefined.
// Tai expression ke definition er age call korle TypeError hoy.
