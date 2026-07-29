/* =============================================================
   09-Objects / 01-object-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// If number keys become strings, why do numeric keys appear first in Object.keys()?

// ---- BEKKHA (Bangla) ----
// String key gulo insertion order-e thake, kintu "integer-like" key (jemon "2", "10")
// alada niyome chole - segulo choto theke boro number order-e agei ashe.
// Tai jei order-e likhecho sei order-e nao pete paro - ei ta boro trap.
// Order dorkar hole array of entries ba Map use korai nirapod.

// ---- CODE ----
const scoreByLevel = {
  "10": "level dosh",
  banana: "fruit key",
  "2": "level dui",
  apple: "arek fruit key",
};

console.log("key order =", Object.keys(scoreByLevel));
console.log("2 ar '2' ek ->", scoreByLevel[2] === scoreByLevel["2"]);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Integer-like key age ashe (choto theke boro), baki string key insertion order-e.
