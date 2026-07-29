/* =============================================================
   09-Objects / 01-object-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What do you get when you read a property that does not exist?

// ---- EXPLANATION ----
// Reading a missing property doesn't throw an error, JS silently gives you undefined.
// This is both convenient and risky — a typo goes unnoticed, you just get undefined.
// So to catch spelling mistakes, use "in" or Object.hasOwn checks.
// This is safe for one level, but a further dot access throws a TypeError.

// ---- CODE ----
const weatherReport = {
  city: "Kolkata",
  temperature: 34,
};

console.log("existing key =", weatherReport.temperature);
console.log("missing key =", weatherReport.humidity);
console.log("typo'd key =", weatherReport.Temperature);
console.log("is it undefined? ->", weatherReport.humidity === undefined);

// ---- OUTPUT ----
// existing key = 34
// missing key = undefined
// typo'd key = undefined
// is it undefined? -> true

// ---- ANSWER ----
// Reading a missing property doesn't error, it gives undefined — so a typo stays hidden.
