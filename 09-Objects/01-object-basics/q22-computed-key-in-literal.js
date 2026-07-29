/* =============================================================
   09-Objects / 01-object-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you use a computed (dynamic) key directly inside an object literal?

// ---- BEKKHA (Bangla) ----
// Object literal-er bhitor [expression]: value likhle expression-er RESULT key hoy.
// Bracket chara likhle expression-er naam-tai literal key hoye jabe - eta trap.
// Template string, function call, joto khushi expression bracket-er bhitor dite paro.
// Duita computed key same result dile porer ta agger take overwrite kore.

// ---- CODE ----
const fieldPrefix = "user";
const dynamicKeyName = "email";

const formValues = {
  [dynamicKeyName]: "soumya@example.com",
  [fieldPrefix + "Id"]: 101,
  [`${fieldPrefix}Role`]: "admin",
  dynamicKeyName: "bracket chara literal key",
};

console.log("object =", formValues);
console.log("keys =", Object.keys(formValues));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// [expr]: value likhle expr-er result key hoy; bracket chara naam-tai literal key.
