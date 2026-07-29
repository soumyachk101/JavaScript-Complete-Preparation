/* =============================================================
   06-Functions / 03-arrow-functions / Q16
   ============================================================= */

// ---- QUESTION ----
// How does an arrow function get a value for its `name` property, since arrow functions are always anonymous?

// ---- BEKKHA (Bangla) ----
// Arrow function nijei anonymous -- tar kono name syntax nei.
// Kintu jokhon take ekta variable ba property te assign kora hoy, JS engine oi name ta bosiye dey.
// Ei feature ke bole "named evaluation" -- ta shudhu direct assignment er khetre kaj kore.
// Common bug: shorasori callback hishebe pathale name khali string ("") thake,
// fole stack trace e "anonymous" dekhay ar debug kora kothin hoye jay.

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

// ---- UTTOR (short answer) ----
// Arrow function anonymous, kintu variable/property te assign korle sei name peye jay.
// Shorasori inline pathale name khali thake, debug e onubidha hoy.
