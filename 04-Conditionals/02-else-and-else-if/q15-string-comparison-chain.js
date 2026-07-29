/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you compare string values through an `else if` chain, and what
// traps (case sensitivity, extra spaces, `=` vs `===`) should you watch for?

// ---- BEKKHA (Bangla) ----
// String compare korte `===` use koro, eta value ar type duitai mele.
// Trap 1: JS case sensitive -> "Admin" ar "admin" alada string.
// Trap 2: extra space ("admin ") match korbe na, tai .trim() kore nao.
// Trap 3: `=` ekta assignment, condition-e dile bug hoy -- `===` likho.
// Bhalo obhyash: age input normalize koro (trim + toLowerCase), tarpor chain.

// ---- CODE ----
const rawInput = "  Admin ";
console.log("rawInput =", JSON.stringify(rawInput));

console.log("Direct compare (rawInput === 'admin'):", rawInput === "admin");

const userRole = rawInput.trim().toLowerCase();
console.log("Normalized userRole =", JSON.stringify(userRole));

if (userRole === "admin") {
  console.log("Access level: full");
} else if (userRole === "editor") {
  console.log("Access level: edit only");
} else if (userRole === "viewer") {
  console.log("Access level: read only");
} else {
  console.log("Access level: none (unknown role)");
}

console.log('"Admin" === "admin" ->', "Admin" === "admin");
console.log('"admin " === "admin" ->', "admin " === "admin");

// ---- OUTPUT ----
// rawInput = "  Admin "
// Direct compare (rawInput === 'admin'): false
// Normalized userRole = "admin"
// Access level: full
// "Admin" === "admin" -> false
// "admin " === "admin" -> false

// ---- UTTOR (short answer) ----
// String chain-e sob somoy === use koro; JS case ar space niye kothin kore dhore.
// Compare-er age input .trim().toLowerCase() kore normalize kore nao.
