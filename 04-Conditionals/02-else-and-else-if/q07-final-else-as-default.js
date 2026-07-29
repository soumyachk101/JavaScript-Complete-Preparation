/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q07
   ============================================================= */

// ---- QUESTION ----
// What job does the final `else` do in a chain, and why is it called the
// default or fallback branch?

// ---- EXPLANATION ----
// The final `else` has no condition, so it definitely runs if every condition
// above it was false. It's the "if nothing else matched" branch.
// It helps catch unknown/unexpected input, such as an invalid role name.
// Without a fallback, nothing happens for bad input, and the bug hides silently.
// Good practice: print the input in the fallback to make debugging easier.

// ---- CODE ----
const userRole = "designer";
console.log("userRole =", userRole);

if (userRole === "admin") {
  console.log("Given full access");
} else if (userRole === "editor") {
  console.log("Can edit content");
} else if (userRole === "viewer") {
  console.log("Can only view");
} else {
  console.log("Unknown role, default access:", userRole);
}

const knownRole = "editor";
console.log("knownRole =", knownRole);

if (knownRole === "admin") {
  console.log("Given full access");
} else if (knownRole === "editor") {
  console.log("Can edit content");
} else {
  console.log("Unknown role, default access:", knownRole);
}

// ---- OUTPUT ----
// userRole = designer
// Unknown role, default access: designer
// knownRole = editor
// Can edit content

// ---- ANSWER ----
// The final else has no condition, so it's guaranteed to run when everything above is false.
// It's the default/fallback branch, the best place to catch unknown input.
