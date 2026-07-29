/* =============================================================
   04-Conditionals / 05-switch-statement / Q07
   ============================================================= */

// ---- QUESTION ----
// When you switch on a string, does letter case matter? How do you handle user
// input like "Admin", "ADMIN" and "admin" safely?

// ---- BEKKHA (Bangla) ----
// String comparison case sensitive, tai "Admin" ar "admin" alada value.
// Switch === use kore, tai boro-hater ekta letter thakleo match fail korbe.
// Safe habit: switch (userInput.toLowerCase()) likhe normalize kore nao.
// Extra safety-r jonno .trim() diye space-o sariye newa jay.

// ---- CODE ----
const typedRole = "  ADMIN ";
console.log("typedRole =", JSON.stringify(typedRole));

console.log("--- WRONG WAY (raw string) ---");
switch (typedRole) {
  case "admin":
    console.log("admin panel khullo");
    break;
  default:
    console.log("match holo na -> default");
}

const cleanRole = typedRole.trim().toLowerCase();
console.log("--- RIGHT WAY (normalize kora) ---");
console.log("cleanRole =", JSON.stringify(cleanRole));
switch (cleanRole) {
  case "admin":
    console.log("admin panel khullo");
    break;
  default:
    console.log("match holo na -> default");
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// String case sensitive, "ADMIN" ar "admin" alada.
// switch (value.trim().toLowerCase()) diye normalize korle safe.
