/* =============================================================
   08-Strings / 05-split-join-templates / Q10
   ============================================================= */

// ---- QUESTION ----
// How does join(separator) build one string out of an array?

// ---- EXPLANATION ----
// join() does the opposite of split(): it builds a string from an array.
// The separator is placed only BETWEEN elements, not at the start or end.
// So for n elements, the separator appears (n - 1) times.
// The array itself doesn't change; a new string is returned.

// ---- CODE ----
const skillList = ["html", "css", "javascript"];
const dashJoined = skillList.join(" - ");
const arrowJoined = skillList.join(" -> ");

console.log("original array       :", JSON.stringify(skillList));
console.log("joined with dash  :", dashJoined);
console.log("joined with arrow :", arrowJoined);
console.log("separator count :", skillList.length - 1);
console.log("array is still    :", JSON.stringify(skillList));

// ---- OUTPUT ----
// original array       : ["html","css","javascript"]
// joined with dash  : html - css - javascript
// joined with arrow : html -> css -> javascript
// separator count : 2
// array is still    : ["html","css","javascript"]

// ---- ANSWER ----
// join(sep) puts sep between the array's elements to build one string; the array stays unchanged.
