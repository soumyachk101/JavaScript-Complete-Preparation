/* =============================================================
   04-Conditionals / 05-switch-statement / Q07
   ============================================================= */

// ---- QUESTION ----
// When you switch on a string, does letter case matter? How do you handle user
// input like "Admin", "ADMIN" and "admin" safely?

// ---- EXPLANATION ----
// String comparison is case sensitive, so "Admin" and "admin" are different values.
// switch uses ===, so even one uppercase letter causes the match to fail.
// Safe habit: write `switch (userInput.toLowerCase())` to normalize it first.
// For extra safety, `.trim()` can also remove leading/trailing spaces.

// ---- CODE ----
const typedRole = "  ADMIN ";
console.log("typedRole =", JSON.stringify(typedRole));

console.log("--- WRONG WAY (raw string) ---");
switch (typedRole) {
  case "admin":
    console.log("admin panel opened");
    break;
  default:
    console.log("no match -> default");
}

const cleanRole = typedRole.trim().toLowerCase();
console.log("--- RIGHT WAY (normalized) ---");
console.log("cleanRole =", JSON.stringify(cleanRole));
switch (cleanRole) {
  case "admin":
    console.log("admin panel opened");
    break;
  default:
    console.log("no match -> default");
}

// ---- OUTPUT ----
// typedRole = "  ADMIN "
// --- WRONG WAY (raw string) ---
// no match -> default
// --- RIGHT WAY (normalized) ---
// cleanRole = "admin"
// admin panel opened

// ---- ANSWER ----
// Strings are case sensitive, "ADMIN" and "admin" are different.
// Normalizing with switch (value.trim().toLowerCase()) makes it safe.
