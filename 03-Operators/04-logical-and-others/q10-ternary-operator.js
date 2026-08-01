/* =============================================================
   03-Operators / 04-logical-and-others / Q10
   ============================================================= */

// ---- QUESTION ----
// How does the ternary operator condition ? whenTrue : whenFalse work?

// ---- EXPLANATION ----
// It is the only operator in JavaScript that takes three operands: a condition,
// a value used when the condition is truthy, and a value used when it is falsy.
// It is an EXPRESSION, not a statement, so its result can be assigned, returned,
// or embedded directly inside a template string or a function argument.
// It is best used for a single simple choice between two values - once the
// branches grow into multiple statements, a plain if/else reads better.
// The condition is coerced to boolean exactly like an if statement would.

// ---- CODE ----
const accountBalance = 450;
const balanceLabel = accountBalance >= 0 ? "in credit" : "overdrawn";
console.log("balance label:", balanceLabel);

// Works inline inside other expressions.
const itemCount = 1;
console.log(`You have ${itemCount} item${itemCount === 1 ? "" : "s"}`);

// The condition is coerced to boolean, same rules as if.
const rawValues = [0, 1, "", "text", null, undefined, NaN];
for (const value of rawValues) {
  console.log(JSON.stringify(value), "->", value ? "truthy" : "falsy");
}

// As a function return value.
function describeTemperature(celsius) {
  return celsius > 30 ? "hot" : "comfortable";
}
console.log(describeTemperature(35));
console.log(describeTemperature(20));

// ---- OUTPUT ----
// balance label: in credit
// You have 1 item
// 0 -> falsy
// 1 -> truthy
// "" -> falsy
// "text" -> truthy
// null -> falsy
// undefined -> falsy
// null -> falsy
// hot
// comfortable

// ---- ANSWER ----
// condition ? whenTrue : whenFalse is an expression that picks one of two
// values using the same truthiness rules as if, useful for a single choice.
