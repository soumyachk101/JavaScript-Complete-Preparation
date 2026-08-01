/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you build a Validator class that runs several independent rule
// functions against a value?

// ---- EXPLANATION ----
// Each rule is a small plain function that takes a value and returns an error
// string, or null when the value passes.
// The Validator class just stores a list of these rules and runs all of them
// with validate(), collecting whichever error messages come back.
// This keeps each rule easy to test alone while letting the class combine any
// number of them, which is the general idea behind composing behaviour out of
// small functions instead of one giant method.

// ---- CODE ----
class Validator {
  #rules = [];

  addRule(ruleFunction) {
    this.#rules.push(ruleFunction);
    return this;
  }

  validate(value) {
    const errors = this.#rules.map((rule) => rule(value)).filter((error) => error !== null);
    return { isValid: errors.length === 0, errors };
  }
}

const isRequired = (value) => (value === "" || value === undefined ? "value is required" : null);
const minLength = (minimum) => (value) =>
  typeof value === "string" && value.length < minimum ? `must be at least ${minimum} characters` : null;
const isEmailShaped = (value) =>
  typeof value === "string" && !value.includes("@") ? "must contain an @" : null;

const usernameValidator = new Validator().addRule(isRequired).addRule(minLength(3));
const emailValidator = new Validator().addRule(isRequired).addRule(isEmailShaped);

console.log("username 'so' ->", usernameValidator.validate("so"));
console.log("username 'soumya' ->", usernameValidator.validate("soumya"));
console.log("email 'bad-email' ->", emailValidator.validate("bad-email"));
console.log("email 'me@example.com' ->", emailValidator.validate("me@example.com"));

// ---- OUTPUT ----
// username 'so' -> { isValid: false, errors: [ 'must be at least 3 characters' ] }
// username 'soumya' -> { isValid: true, errors: [] }
// email 'bad-email' -> { isValid: false, errors: [ 'must contain an @' ] }
// email 'me@example.com' -> { isValid: true, errors: [] }

// ---- ANSWER ----
// The Validator stores a list of small rule functions and runs every one of
// them against a value, collecting the failures into a single result.
