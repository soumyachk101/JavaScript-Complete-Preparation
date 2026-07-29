/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q07
   ============================================================= */

// ---- QUESTION ----
// What job does the final `else` do in a chain, and why is it called the
// default or fallback branch?

// ---- BEKKHA (Bangla) ----
// Shesher `else`-er kono condition nei, tai uporer sob condition false hole
// eta obossoi cholé. Eta holo "ar kichu na milley ja hobe" branch.
// Eta unknown / unexpected input dhorte shahajjo kore, jemon bhul role name.
// Fallback na thakle bhul input-e kichui hoy na, bug chup kore luki thake.
// Bhalo obhyash: fallback-e input-ta print kore dao, debug sohoj hoy.

// ---- CODE ----
const userRole = "designer";
console.log("userRole =", userRole);

if (userRole === "admin") {
  console.log("Full access diya holo");
} else if (userRole === "editor") {
  console.log("Content edit korte parbe");
} else if (userRole === "viewer") {
  console.log("Sudhu dekhte parbe");
} else {
  console.log("Unknown role, default access:", userRole);
}

const knownRole = "editor";
console.log("knownRole =", knownRole);

if (knownRole === "admin") {
  console.log("Full access diya holo");
} else if (knownRole === "editor") {
  console.log("Content edit korte parbe");
} else {
  console.log("Unknown role, default access:", knownRole);
}

// ---- OUTPUT ----
// userRole = designer
// Unknown role, default access: designer
// knownRole = editor
// Content edit korte parbe

// ---- UTTOR (short answer) ----
// Shesher else-er condition nei, tai baki sob false hole eta guaranteed cholé.
// Eta default/fallback branch, unknown input dhorar jonno best jayga.
