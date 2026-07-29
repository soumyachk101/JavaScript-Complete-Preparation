/* =============================================================
   04-Conditionals / 05-switch-statement / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a `switch` statement in JavaScript and what is its basic syntax?

// ---- BEKKHA (Bangla) ----
// Switch holo ekta conditional statement je ekta value-ke onek case-er
// sathe milay. Syntax: switch (value) { case option: ... break; }
// JS upor theke niche prottek case-er sathe value compare kore.
// Je case match kore sekhan theke code chalu hoy, break pele thame.
// Onek gulo fixed option thakle if / else if-er cheye switch porte sohoj.

// ---- CODE ----
const dayNumber = 3;
console.log("dayNumber =", dayNumber);

switch (dayNumber) {
  case 1:
    console.log("case 1 match korlo -> Monday");
    break;
  case 2:
    console.log("case 2 match korlo -> Tuesday");
    break;
  case 3:
    console.log("case 3 match korlo -> Wednesday");
    break;
}

console.log("switch block shesh, tar por-er line cholé");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// switch (value) { case option: code; break; } -> value-ke case-er sathe milay.
// Match hole sei case theke code chalu hoy.
