/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q03
   ============================================================= */

// ---- QUESTION ----
// Can any code outside the class body read a private field, even from a
// method defined on the same instance later?

// ---- EXPLANATION ----
// A private field is scoped to the exact class body where it is declared ->
// only methods written inside that body can use #fieldName syntax at all.
// Code outside, even code that has a direct reference to the instance, simply
// has no valid syntax to reach it -> `instance.#field` outside the class is a
// SyntaxError, not a runtime denial.
// The only door in or out is whatever public methods the class itself
// chooses to expose.

// ---- CODE ----
class SecretHolder {
  #secret;

  constructor(secret) {
    this.#secret = secret;
  }

  revealThroughMethod() {
    return this.#secret;
  }
}

const holder = new SecretHolder("the launch code is 1234");
console.log("reading through the class's own public method:", holder.revealThroughMethod());
console.log("there is no bracket or dot syntax that reaches #secret from out here");

// ---- OUTPUT ----
// reading through the class's own public method: the launch code is 1234
// there is no bracket or dot syntax that reaches #secret from out here

// ---- ANSWER ----
// Only methods written inside the class body can use the #fieldName syntax;
// outside code can only get at the value through a public method the class
// exposes.
