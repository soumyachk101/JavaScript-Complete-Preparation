/* =============================================================
   05-Loops / 05-for-of-for-in / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens if you use `for...of` directly on a plain object?

// ---- BEKKHA (Bangla) ----
// TypeError — "object is not iterable".
// Karon plain object-e Symbol.iterator nei. Array, String, Map, Set-e ache,
// tai segulo-te for...of cholé.
// Object ghorate Object.keys / values / entries lagbe.

// ---- CODE ----
const userProfile = { name: "Soumya", age: 25 };

try {
  for (const value of userProfile) {
    console.log(value);
  }
} catch (error) {
  console.log("Error dhoralam:", error.constructor.name);
  console.log("Message:", error.message);
}

// Sothik upay:
for (const value of Object.values(userProfile)) {
  console.log("value:", value);
}

// ---- OUTPUT ----
// Error dhoralam: TypeError
// Message: userProfile is not iterable
// value: Soumya
// value: 25

// ---- UTTOR (short answer) ----
// Plain object iterable noy — TypeError. Object.values()/entries() use koro.
