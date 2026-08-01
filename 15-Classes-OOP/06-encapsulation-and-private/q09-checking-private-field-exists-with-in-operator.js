/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you check whether an object actually has a given private field,
// from inside the class?

// ---- EXPLANATION ----
// The special `#field in object` syntax checks for a private field's presence
// without ever reading its value, and (like all private syntax) only works
// inside the class body that declared the field.
// It is especially useful with static methods that receive an unknown object
// and need to confirm it was actually built by this exact class before
// treating it as one.
// The trap is using a plain `in` check like `"balance" in obj` for this ->
// that only sees normal enumerable-ish properties, never private fields.

// ---- CODE ----
class Token {
  #value;

  constructor(value) {
    this.#value = value;
  }

  static isToken(candidate) {
    return #value in candidate;
  }
}

const realToken = new Token("abc123");
const fakeToken = { value: "abc123" };

console.log("real token has the private field:", Token.isToken(realToken));
console.log("plain object does not:", Token.isToken(fakeToken));

// ---- OUTPUT ----
// real token has the private field: true
// plain object does not: false

// ---- ANSWER ----
// `#field in object` checks whether an object was built with that private
// field, without exposing or needing its value.
