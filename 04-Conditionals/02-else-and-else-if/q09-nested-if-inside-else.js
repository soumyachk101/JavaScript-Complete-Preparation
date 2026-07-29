/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q09
   ============================================================= */

// ---- QUESTION ----
// How does a nested `if` inside an `else` block work, and how is it related
// to writing `else if`?

// ---- BEKKHA (Bangla) ----
// `else if` asole kono notun keyword noy. Eta holo else-er bhitore arekta if.
// Manually likhle: else { if (...) {...} else {...} } -- ekdom same kaj.
// Nested version-e brace ar indentation bere jay, porte kosto hoy.
// Tai JS-e amra `else if` likhe flat rakhi, behaviour hubohu ek.
// Niche duita version cholie dekhachhi, duitar output ek-i.

// ---- CODE ----
const accountBalance = 450;
console.log("accountBalance =", accountBalance);

console.log("--- Nested if inside else ---");
if (accountBalance >= 1000) {
  console.log("Premium account");
} else {
  if (accountBalance >= 500) {
    console.log("Standard account");
  } else {
    console.log("Basic account");
  }
}

console.log("--- Same logic with else if ---");
if (accountBalance >= 1000) {
  console.log("Premium account");
} else if (accountBalance >= 500) {
  console.log("Standard account");
} else {
  console.log("Basic account");
}

console.log("Duita form-er behaviour hubohu ek");

// ---- OUTPUT ----
// accountBalance = 450
// --- Nested if inside else ---
// Basic account
// --- Same logic with else if ---
// Basic account
// Duita form-er behaviour hubohu ek

// ---- UTTOR (short answer) ----
// `else if` holo else-er bhitore nested if-er shortcut, behaviour ek-i.
// Flat `else if` likhle brace kome jay ar code onek beshi porar joggo hoy.
