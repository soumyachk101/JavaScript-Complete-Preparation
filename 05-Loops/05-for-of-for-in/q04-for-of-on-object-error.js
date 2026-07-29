/* =============================================================
   05-Loops / 05-for-of-for-in / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens if you use `for...of` directly on a plain object?

// ---- EXPLANATION ----
// You get a TypeError — "object is not iterable".
// This happens because a plain object doesn't have Symbol.iterator. Array,
// String, Map, and Set do have it, which is why for...of works on those.
// To iterate over an object you need Object.keys / values / entries.

// ---- CODE ----
const userProfile = { name: "Soumya", age: 25 };

try {
  for (const value of userProfile) {
    console.log(value);
  }
} catch (error) {
  console.log("caught error:", error.constructor.name);
  console.log("Message:", error.message);
}

// The correct approach:
for (const value of Object.values(userProfile)) {
  console.log("value:", value);
}

// ---- OUTPUT ----
// caught error: TypeError
// Message: userProfile is not iterable
// value: Soumya
// value: 25

// ---- ANSWER ----
// A plain object isn't iterable — TypeError. Use Object.values()/entries() instead.
