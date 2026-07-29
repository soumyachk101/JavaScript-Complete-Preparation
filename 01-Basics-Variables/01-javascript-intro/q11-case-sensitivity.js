/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q11
   ============================================================= */

// ---- QUESTION ----
// Is JavaScript case sensitive? What happens if you write userName in one place
// and username in another?

// ---- BEKKHA (Bangla) ----
// Ha, JavaScript purota case sensitive. userName ar username duita SOMPURNO
// alada naam. Keyword-o same -- `if` cholbe kintu `If` cholbe na.
// Ei karone typo dhora pore na, ReferenceError ase ba undefined pao.
// Bhachate hole ekta convention (camelCase) fix kore stick koro.

// ---- CODE ----
const userName = "Soumya";
const userNAME = "Different Person";

console.log("userName =", userName);
console.log("userNAME =", userNAME);
console.log("Are they the same variable?", userName === userNAME);

try {
  console.log(username);
} catch (thrownError) {
  console.log("Typing 'username' threw:", thrownError.name);
}

try {
  eval("If (true) { console.log('never runs'); }");
} catch (thrownError) {
  console.log("Capital 'If' threw:", thrownError.name);
}

// ---- OUTPUT ----
// userName = Soumya
// userNAME = Different Person
// Are they the same variable? false
// Typing 'username' threw: ReferenceError
// Capital 'If' threw: SyntaxError

// ---- UTTOR (short answer) ----
// JavaScript case sensitive -- userName ar username alada, ar keyword-o
// choto haate likhte hoy.
