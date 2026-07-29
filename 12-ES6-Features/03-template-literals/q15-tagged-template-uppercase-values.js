/* =============================================================
   12-ES6-Features / 03-template-literals / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you write a tag function that upper-cases only the interpolated
// values and leaves the surrounding text untouched?

// ---- EXPLANATION ----
// The tag receives the literal chunks and the values separately, so it can
// transform one group without touching the other.
// Rebuild the string by walking the chunks and appending the transformed value
// after each one, skipping the value step for the final chunk.
// This is the core idea behind every real tag - formatting, localisation,
// currency, escaping - the transform simply changes.
// The trap is that values may not be strings, so convert with String() before
// calling a string method on them.

// ---- CODE ----
function emphasize(strings, ...values) {
  return strings.reduce((output, chunk, index) => {
    const value = index < values.length ? String(values[index]).toUpperCase() : "";
    return output + chunk + value;
  }, "");
}

const userName = "ada lovelace";
const userRole = "engineer";
const yearsOfService = 7;

console.log("plain    :", `Hello ${userName}, our ${userRole} of ${yearsOfService} years.`);
console.log("tagged   :", emphasize`Hello ${userName}, our ${userRole} of ${yearsOfService} years.`);
console.log("no values:", emphasize`nothing to transform here`);

// ---- OUTPUT ----
// plain    : Hello ada lovelace, our engineer of 7 years.
// tagged   : Hello ADA LOVELACE, our ENGINEER of 7 years.
// no values: nothing to transform here

// ---- ANSWER ----
// Walk the chunks with reduce and append String(value).toUpperCase() after each
// one, leaving the literal text exactly as written.
