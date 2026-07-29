/* =============================================================
   08-Strings / 05-split-join-templates / Q22
   ============================================================= */

// ---- QUESTION ----
// Why is a template literal easier to read than the same string built with + concatenation?

// ---- EXPLANATION ----
// With +, you have to manually manage quotes and spaces — forgetting one
// space causes text to run together, and it's easy to miss visually.
// With a template literal, what you see is what you get, with spaces staying exactly in place.
// Another big advantage: with +, if a number is involved, it can silently
// turn into string concatenation.

// ---- CODE ----
const cityName = "Kolkata";
const dayCount = 3;

const concatVersion = "Trip to " + cityName + " for " + dayCount + " days";
const buggyConcat = "Trip to " + cityName + "for " + dayCount + " days";
const templateVersion = `Trip to ${cityName} for ${dayCount} days`;

console.log("concat version  :", concatVersion);
console.log("missing space bug :", buggyConcat);
console.log("template version:", templateVersion);
console.log("are both the same?     :", concatVersion === templateVersion);
console.log("number + trap   :", "total " + 2 + 3, "vs", `total ${2 + 3}`);

// ---- OUTPUT ----
// concat version  : Trip to Kolkata for 3 days
// missing space bug : Trip to Kolkatafor 3 days
// template version: Trip to Kolkata for 3 days
// are both the same?     : true
// number + trap   : total 23 vs total 5

// ---- ANSWER ----
// With a template literal, spaces and quotes are visible as-is, making it easier to read and less bug-prone than +.
