/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you write an internal helper for a static method that should not be
// part of the public static API?

// ---- EXPLANATION ----
// static #methodName combines both rules again, but for a method this time ->
// it lives on the class and only other static methods in the same class body
// can call it.
// It is called with ClassName.#methodName(...) (or `this.#methodName(...)`
// from inside another static method, where `this` is the class).
// This keeps internal-only computation out of the public static surface, the
// same way a private instance method keeps internals off the public instance
// surface.

// ---- CODE ----
class IdGenerator {
  static #nextId = 1;

  static #format(rawId) {
    return `ID-${String(rawId).padStart(4, "0")}`;
  }

  static generate() {
    const formatted = IdGenerator.#format(IdGenerator.#nextId);
    IdGenerator.#nextId += 1;
    return formatted;
  }
}

console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());

// ---- OUTPUT ----
// ID-0001
// ID-0002
// ID-0003

// ---- ANSWER ----
// static #methodName is a private helper scoped to the class itself, callable
// only from other static methods in that same class.
