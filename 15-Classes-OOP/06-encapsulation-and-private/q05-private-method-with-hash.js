/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you write a helper method that only the class itself can call?

// ---- EXPLANATION ----
// A private method is declared with the same # prefix as a private field,
// and is called with this.#methodName(...) from other methods in the class.
// It can hold internal logic the class relies on without exposing that logic
// (or its existence) as part of the public API.
// The trap is calling a private method before it exists textually in an older
// mental model of JS -> class bodies are fully set up before any method runs,
// so this works fine regardless of declaration order.

// ---- CODE ----
class PasswordChecker {
  #minimumLength = 8;

  #hasMinimumLength(password) {
    return password.length >= this.#minimumLength;
  }

  #hasNumber(password) {
    return /[0-9]/.test(password);
  }

  isStrong(password) {
    return this.#hasMinimumLength(password) && this.#hasNumber(password);
  }
}

const checker = new PasswordChecker();
console.log("isStrong('abc'):", checker.isStrong("abc"));
console.log("isStrong('abcdefgh'):", checker.isStrong("abcdefgh"));
console.log("isStrong('abcdefg1'):", checker.isStrong("abcdefg1"));

// ---- OUTPUT ----
// isStrong('abc'): false
// isStrong('abcdefgh'): false
// isStrong('abcdefg1'): true

// ---- ANSWER ----
// A private method (#methodName) can only be called from inside the same
// class, keeping internal helper logic out of the public API.
