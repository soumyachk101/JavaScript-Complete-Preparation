/* =============================================================
   03-Operators / 02-assignment / Q04
   ============================================================= */

// ---- QUESTION ----
// What does "first = second = third = 0" do, and why is it risky?

// ---- EXPLANATION ----
// = is right-associative, so the chain groups as first = (second = (third = 0)).
// The innermost assignment runs first and returns 0, which flows leftwards into
// each variable.
// The risk is declaration: "let first = second = 0" only declares first; second
// becomes an implicit global (and throws in strict mode).
// Chained assignment is also easy to misread, so declaring each variable on its
// own line is usually the better trade.

// ---- CODE ----
let firstCounter;
let secondCounter;
let thirdCounter;

firstCounter = secondCounter = thirdCounter = 0;
console.log("first:", firstCounter, "| second:", secondCounter, "| third:", thirdCounter);

// Right-associative: prove it with a visible expression.
let alphaValue;
let betaValue;
alphaValue = betaValue = 2 + 3;
console.log("alpha:", alphaValue, "| beta:", betaValue);

// The declaration trap - only declaredOne is actually declared here.
try {
  eval('"use strict"; let declaredOne = undeclaredTwo = 5;');
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// Chaining with objects copies the SAME reference, not a copy.
const sharedSettings = {};
let panelSettings;
let sidebarSettings;
panelSettings = sidebarSettings = sharedSettings;
panelSettings.theme = "dark";
console.log("sidebarSettings:", sidebarSettings);
console.log("same object?   :", panelSettings === sidebarSettings);

// ---- OUTPUT ----
// first: 0 | second: 0 | third: 0
// alpha: 5 | beta: 5
// caught: ReferenceError: undeclaredTwo is not defined
// sidebarSettings: { theme: 'dark' }
// same object?   : true

// ---- ANSWER ----
// Chained assignment runs right to left and gives every variable the same value;
// declare each variable first so none leaks into the global scope.
