/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q18
   ============================================================= */

// ---- QUESTION ----
// An arrow function is anonymous, so where does its name property come from?

// ---- EXPLANATION ----
// The arrow itself has no name in the syntax. ES6 added "named evaluation": when
// an anonymous function is assigned to a const, let, var, object property or
// default parameter, the engine copies that binding name onto fn.name.
// This matters because stack traces and debugger output use fn.name.
// An arrow passed straight into a call as an argument has no binding to borrow
// from, so its name stays the empty string.
// The trap: those unnamed callbacks show up as anonymous frames in stack traces,
// which makes deep async errors harder to read.

// ---- CODE ----
const doubleValue = (number) => number * 2;
const handlers = { onSave: () => "saved" };
const callbackList = [(value) => value];

function reportName(callback) {
  return JSON.stringify(callback.name);
}

console.log("assigned to const  :", JSON.stringify(doubleValue.name));
console.log("object property    :", JSON.stringify(handlers.onSave.name));
console.log("inside an array     :", JSON.stringify(callbackList[0].name));
console.log("passed inline      :", reportName((value) => value));
console.log("passed by variable :", reportName(doubleValue));

// ---- OUTPUT ----
// assigned to const  : "doubleValue"
// object property    : "onSave"
// inside an array     : ""
// passed inline      : ""
// passed by variable : "doubleValue"

// ---- ANSWER ----
// The name is inferred from the binding it is assigned to; an arrow passed
// directly as an argument has an empty name.
