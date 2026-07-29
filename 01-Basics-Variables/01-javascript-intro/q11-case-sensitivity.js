/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q11
   ============================================================= */

// ---- QUESTION ----
// Is JavaScript case sensitive? What happens if you write userName in one place
// and username in another?

// ---- EXPLANATION ----
// Yes, JavaScript is fully case sensitive. userName and username are
// COMPLETELY different names. Keywords too -- `if` works but `If` doesn't.
// Because of this, typos aren't caught early, and you get a ReferenceError
// or undefined instead. To avoid this, pick one convention (camelCase) and
// stick to it.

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

// ---- ANSWER ----
// JavaScript is case sensitive -- userName and username are different, and
// keywords must be written in lowercase too.
