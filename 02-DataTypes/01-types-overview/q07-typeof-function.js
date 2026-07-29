/* =============================================================
   02-DataTypes / 01-types-overview / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does typeof return "function" when functions are objects?

// ---- EXPLANATION ----
// Functions really are objects - you can attach properties to them - but the
// spec gives them their own typeof result because "can I call this?" is such
// a common question.
// So typeof someValue === "function" is the standard way to check that a
// callback was actually passed in.

// ---- CODE ----
function calculateTax(amount) {
  return amount * 0.18;
}

calculateTax.version = "1.0";          // functions can hold properties

console.log("typeof function:", typeof calculateTax);
console.log("property on a function:", calculateTax.version);
console.log("is it also an object?", calculateTax instanceof Object);

function runCallback(possibleCallback) {
  if (typeof possibleCallback !== "function") {
    return "not callable";
  }
  return possibleCallback(1000);
}

console.log(runCallback(calculateTax));
console.log(runCallback("not a function"));

// ---- OUTPUT ----
// typeof function: function
// property on a function: 1.0
// is it also an object? true
// 180
// not callable

// ---- ANSWER ----
// Functions are callable objects, and typeof gives them a dedicated
// "function" result so you can check callability.
