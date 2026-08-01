/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q13
   ============================================================= */

// ---- QUESTION ----
// What does a static helper method look like when it does not need `this` at
// all?

// ---- EXPLANATION ----
// Some logic is purely a function of its arguments -> it does not read or
// write any instance state, so it never needs `this`.
// Grouping it as a static method still makes sense: it is conceptually
// related to the class, and callers find it at ClassName.helper instead of a
// loose standalone function.
// The trap is adding `this` "just in case" -> if the body never actually uses
// it, that is a strong sign the method should be static, not an instance
// method.

// ---- CODE ----
class StringHelper {
  static isPalindrome(text) {
    const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = normalized.split("").reverse().join("");
    return normalized === reversed;
  }

  static truncate(text, maxLength) {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  }
}

console.log("isPalindrome('Racecar'):", StringHelper.isPalindrome("Racecar"));
console.log("isPalindrome('hello'):", StringHelper.isPalindrome("hello"));
console.log("truncate('JavaScript classes', 10):", StringHelper.truncate("JavaScript classes", 10));

// ---- OUTPUT ----
// isPalindrome('Racecar'): true
// isPalindrome('hello'): false
// truncate('JavaScript classes', 10): JavaScript...

// ---- ANSWER ----
// When a method only depends on its parameters, it does not need `this`, so
// it fits naturally as a static helper on the class.
