/* =============================================================
   06-Functions / 03-arrow-functions / Q03
   ============================================================= */

// ---- QUESTION ----
// When can you omit the parentheses around an arrow function's parameter?

// ---- EXPLANATION ----
// If there's exactly one simple parameter, the parentheses are optional.
// `userName => ...` and `(userName) => ...` are the same thing.
// But with a default value, rest param, or destructuring, parentheses are MUST.
// Common bug: dropping the parens with two parameters causes a SyntaxError.
// Many teams' style guides always keep the parens -- it's a safe habit.

// ---- CODE ----
const doubleAmount = amountValue => amountValue * 2;
const shoutLabel = (labelText) => labelText.toUpperCase();
const withDefaultTax = (taxRate = 5) => "tax rate is " + taxRate;
const firstItemOf = ([firstItem]) => firstItem;

console.log("no parens:", doubleAmount(21));
console.log("with parens:", shoutLabel("discount"));
console.log("default needs parens:", withDefaultTax());
console.log("destructuring needs parens:", firstItemOf(["pen", "book"]));

// ---- OUTPUT ----
// no parens: 42
// with parens: DISCOUNT
// default needs parens: tax rate is 5
// destructuring needs parens: pen

// ---- ANSWER ----
// With one plain parameter, parentheses can be dropped.
// With a default, rest, or destructuring, parentheses are required.
