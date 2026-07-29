/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you combine ?. and ?? to read deep data with a default?

// ---- EXPLANATION ----
// ?. turns a missing path into undefined, and ?? then swaps that undefined for
// your default. Together they read "give me this deep value, or this fallback".
// Real-world use: pulling optional preferences out of an API user object.
// The common trap: the default applies to the whole chain result, so a deep
// value that is genuinely null also gets replaced. If you need to tell
// "missing" apart from "explicitly null", check with the in operator instead.

// ---- CODE ----
const apiUser = {
  name: "Ananya",
  preferences: { notifications: { email: false } },
};
const bareUser = { name: "Karan" };

console.log("existing deep value =", apiUser.preferences?.notifications?.email ?? true);
console.log("missing deep value =", bareUser.preferences?.notifications?.email ?? true);
console.log("missing middle level =", apiUser.preferences?.privacy?.showEmail ?? "hidden");

const nulledUser = { preferences: { notifications: { email: null } } };
console.log("explicit null also falls back =", nulledUser.preferences?.notifications?.email ?? true);
console.log("but the key really exists =", "email" in nulledUser.preferences.notifications);

// ---- OUTPUT ----
// existing deep value = false
// missing deep value = true
// missing middle level = hidden
// explicit null also falls back = true
// but the key really exists = true

// ---- ANSWER ----
// Chain with ?. and end with ?? default, e.g. user.preferences?.theme ?? "light";
// note that an explicit null is replaced by the default as well.
