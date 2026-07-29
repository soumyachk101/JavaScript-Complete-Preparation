/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the exact syntax of an `if / else if / else` chain, and how many
// conditions can it check?

// ---- BEKKHA (Bangla) ----
// Chain-er structure: if (c1) {} else if (c2) {} else if (c3) {} else {}.
// `else if` mane holo else-er bhitore arekta if, JS eta short kore likhte dey.
// Joto khushi `else if` dite paro, kintu `else` sob shese ekbar-i ase.
// JS uporer theke niche ek ek kore condition check kore.
// Jei prothom condition true, oi block cholé ar chain sesh.

// ---- CODE ----
const temperature = 32;
console.log("temperature =", temperature);

if (temperature >= 40) {
  console.log("Khub gorom: heat warning");
} else if (temperature >= 30) {
  console.log("Gorom: fan chalao");
} else if (temperature >= 20) {
  console.log("Aramdayok weather");
} else {
  console.log("Thanda: sweater poro");
}

console.log("Chain-e koyta condition check hoy: uporer theke ek ek kore");

// ---- OUTPUT ----
// temperature = 32
// Gorom: fan chalao
// Chain-e koyta condition check hoy: uporer theke ek ek kore

// ---- UTTOR (short answer) ----
// if (c1) ... else if (c2) ... else { } -> joto khushi else if, else ekta shese.
// JS upor theke niche check kore, prothom true block cholé.
