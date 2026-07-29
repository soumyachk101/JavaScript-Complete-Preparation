/* =============================================================
   04-Conditionals / 06-logical-operators / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you chain many `&&` checks to validate a signup form, and what does
// short circuiting buy you in that chain?

// ---- EXPLANATION ----
// A form is only valid when every rule is met together, hence the && chain.
// && evaluates left to right and stops at the first falsy value.
// So check existence first (does the value exist), then check its length or format.
// Checking in reverse order would cause a TypeError trying to read the length of undefined.

// ---- CODE ----
function isSignupValid(formData) {
  return Boolean(
    formData &&
    typeof formData.email === "string" &&
    formData.email.includes("@") &&
    typeof formData.password === "string" &&
    formData.password.length >= 8 &&
    formData.acceptedTerms === true
  );
}

const goodForm = { email: "soumya@example.com", password: "secret123", acceptedTerms: true };
const shortPassword = { email: "soumya@example.com", password: "abc", acceptedTerms: true };
const noTerms = { email: "soumya@example.com", password: "secret123", acceptedTerms: false };
const badEmail = { email: "soumya-example.com", password: "secret123", acceptedTerms: true };

console.log("goodForm      ->", isSignupValid(goodForm));
console.log("shortPassword ->", isSignupValid(shortPassword));
console.log("noTerms       ->", isSignupValid(noTerms));
console.log("badEmail      ->", isSignupValid(badEmail));
console.log("null form     ->", isSignupValid(null));
console.log("even a null form doesn't crash, because the chain stopped at the first check");

// ---- OUTPUT ----
// goodForm      -> true
// shortPassword -> false
// noTerms       -> false
// badEmail      -> false
// null form     -> false
// even a null form doesn't crash, because the chain stopped at the first check

// ---- ANSWER ----
// In an && chain, every rule must be met, and the chain stops at the first falsy value.
// Check existence first, format checks afterward.
