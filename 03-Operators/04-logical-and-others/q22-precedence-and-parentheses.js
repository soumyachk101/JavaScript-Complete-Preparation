/* =============================================================
   03-Operators / 04-logical-and-others / Q22
   ============================================================= */

// ---- QUESTION ----
// How does operator precedence decide evaluation order, and when should
// parentheses be added even if they are not required?

// ---- EXPLANATION ----
// Every operator has a precedence level; higher-precedence operators bind
// tighter and run first, exactly like * before + in ordinary arithmetic.
// && binds tighter than ||, so "a || b && c" means "a || (b && c)", not
// "(a || b) && c" - a very common source of subtle logic bugs.
// Comparison operators bind tighter than && and ||, so "x > 0 && y > 0" needs no
// parentheses to work correctly - but adding them anyway costs nothing and
// removes any doubt for the reader.
// Parentheses never change what CORRECT code does; they only exist to make the
// grouping obvious, so use them generously in any condition with more than one
// operator.

// ---- CODE ----
const resultWithoutParens = true || false && false;
const resultWithParensMatchingPrecedence = true || (false && false);
console.log("true || false && false          :", resultWithoutParens);
console.log("true || (false && false)        :", resultWithParensMatchingPrecedence);
console.log("same result, parens just clarify:", resultWithoutParens === resultWithParensMatchingPrecedence);

const wrongIfGroupedAsAnd = (true || false) && false;
console.log("(true || false) && false        :", wrongIfGroupedAsAnd, " (different! shows the trap)");

// Comparisons bind tighter than && - both lines below are identical.
const currentAge = 25;
const hasLicense = true;
console.log("x > 0 && y     :", currentAge > 18 && hasLicense);
console.log("(x > 0) && y   :", (currentAge > 18) && hasLicense);

// * binds tighter than +, same idea as && binding tighter than ||.
console.log("2 + 3 * 4   :", 2 + 3 * 4);
console.log("(2 + 3) * 4 :", (2 + 3) * 4);

// ---- OUTPUT ----
// true || false && false          : true
// true || (false && false)        : true
// same result, parens just clarify: true
// (true || false) && false        : false  (different! shows the trap)
// x > 0 && y     : true
// (x > 0) && y   : true
// 2 + 3 * 4   : 14
// (2 + 3) * 4 : 20

// ---- ANSWER ----
// Higher-precedence operators evaluate first (&& before ||, comparisons before
// both); parentheses do not change correct code, they just remove any doubt.
