/* =============================================================
   04-Conditionals / 06-logical-operators / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you chain many `&&` checks to validate a signup form, and what does
// short circuiting buy you in that chain?

// ---- BEKKHA (Bangla) ----
// Form valid tokhon-i jokhon shob niyom ek shathe mane, tai && chain.
// && bam theke dan-e cholé, prothom falsy peleyi thame.
// Tai age astitto check (value ache ki na), pore tar length ba format check.
// Ulto order likhle undefined-er length porte giye TypeError khabe.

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
console.log("null form-eo crash holo na, karon prothom check-ei chain thamlo");

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && chain-e shob niyom milte hobe, ar prothom falsy-tei chain theme jay.
// Tai astitto check age likho, format check pore.
