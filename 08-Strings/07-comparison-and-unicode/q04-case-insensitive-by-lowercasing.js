/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you compare two strings while ignoring their letter case?

// ---- BEKKHA (Bangla) ----
// Dui string-ke ek-i case-e enye tarpor compare korte hoy - sadharonoto
// toLowerCase() diye. Sudhu ek pashe lowercase korle kaj hobe na.
// Login email ba username match korar somoy ei step mandatory,
// noile "Soumya" ar "soumya" alada user hoye jabe.

// ---- CODE ----
const typedEmail = "Soumya@Example.COM";
const savedEmail = "soumya@example.com";

console.log("direct compare ->", typedEmail === savedEmail);
console.log("lowercased typed ->", typedEmail.toLowerCase());
console.log("case-insensitive compare ->", typedEmail.toLowerCase() === savedEmail.toLowerCase());

const inputCity = "  KOLKATA ";
const storedCity = "kolkata";
console.log("trim + lowercase compare ->", inputCity.trim().toLowerCase() === storedCity);

// ---- OUTPUT ----
// direct compare -> false
// lowercased typed -> soumya@example.com
// case-insensitive compare -> true
// trim + lowercase compare -> true

// ---- UTTOR (short answer) ----
// Dui dike toLowerCase() kore tarpor === diye compare korte hobe.
// Dorkar hole age trim() kore nao.
