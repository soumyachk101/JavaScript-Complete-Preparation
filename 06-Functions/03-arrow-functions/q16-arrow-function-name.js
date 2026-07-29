/* =============================================================
   06-Functions / 03-arrow-functions / Q16
   ============================================================= */

// ---- QUESTION ----
// How does an arrow function get a value for its `name` property, since arrow functions are always anonymous?

// ---- EXPLANATION ----
// An arrow function is itself anonymous -- it has no name syntax of its own.
// But when it's assigned to a variable or property, the JS engine assigns that name to it.
// This feature is called "named evaluation" -- it only works for direct assignment.
// Common bug: passing it directly as a callback leaves the name as an empty
// string (""), so the stack trace shows "anonymous" and debugging becomes harder.

// ---- CODE ----
const formatLabel = (labelText) => labelText.trim();
const helperBox = { cleanText: (rawText) => rawText.trim() };
const callbackList = [(oneValue) => oneValue];

console.log("assigned to const, name is:", JSON.stringify(formatLabel.name));
console.log("object property, name is:", JSON.stringify(helperBox.cleanText.name));
console.log("inside array, name is:", JSON.stringify(callbackList[0].name));

function runAndReportName(passedFunction) {
  console.log("name seen inside caller:", JSON.stringify(passedFunction.name));
}
runAndReportName(formatLabel);
runAndReportName((oneValue) => oneValue);

// ---- OUTPUT ----
// assigned to const, name is: "formatLabel"
// object property, name is: "cleanText"
// inside array, name is: ""
// name seen inside caller: "formatLabel"
// name seen inside caller: ""

// ---- ANSWER ----
// An arrow function is anonymous, but assigning it to a variable/property gives it that name.
// Passed inline directly, the name stays empty, causing debugging trouble.
