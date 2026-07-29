/* =============================================================
   04-Conditionals / 04-ternary-operator / Q10
   ============================================================= */

// ---- QUESTION ----
// Why does mixing string concatenation with a ternary give the wrong result
// unless you add parentheses?

// ---- EXPLANATION ----
// The `+` operator has higher precedence than the ternary.
// So `"Status: " + isActive ? "on" : "off"` first joins the string.
// That joined string is always truthy, so you always get "on".
// Fix: wrap the ternary in parentheses, so it evaluates first.

// ---- CODE ----
const isActive = false;
console.log("isActive =", isActive);

// Wrong way: no parentheses
const wrongLabel = "Status: " + isActive ? "on" : "off";
console.log("wrong ->", wrongLabel);

// Why: the + happens first
console.log('("Status: " + isActive) =', "Status: " + isActive);
console.log("that string is truthy ->", Boolean("Status: " + isActive));

// Right way: parentheses around the ternary
const rightLabel = "Status: " + (isActive ? "on" : "off");
console.log("right ->", rightLabel);

// ---- OUTPUT ----
// isActive = false
// wrong -> on
// ("Status: " + isActive) = Status: false
// that string is truthy -> true
// right -> Status: off

// ---- ANSWER ----
// + has higher precedence than the ternary, so concatenation happens first.
// Wrap the ternary in parentheses: "Status: " + (isActive ? "on" : "off").
