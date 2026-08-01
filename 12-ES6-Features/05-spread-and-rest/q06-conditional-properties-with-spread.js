/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you conditionally add a property to an object literal with spread,
// e.g. { ...baseConfig, ...(isAdmin ? { role: "admin" } : {}) }?

// ---- EXPLANATION ----
// A ternary can produce either a one-key object or an empty object, and
// spreading an empty object contributes nothing at all - no key, no value,
// not even undefined. That makes "...(condition ? { key: value } : {})" a
// clean way to add a property only when a condition holds, without an
// if-statement or mutating the object after the fact.

// ---- CODE ----
const baseConfig = { name: "dashboard-user" };

function buildConfig(isAdmin) {
  return { ...baseConfig, ...(isAdmin ? { role: "admin" } : {}) };
}

const adminConfig = buildConfig(true);
const regularConfig = buildConfig(false);

console.log("adminConfig  :", adminConfig);
console.log("regularConfig:", regularConfig);
console.log("'role' in adminConfig?", "role" in adminConfig);
console.log("'role' in regularConfig?", "role" in regularConfig);

// ---- OUTPUT ----
// adminConfig  : { name: 'dashboard-user', role: 'admin' }
// regularConfig: { name: 'dashboard-user' }
// 'role' in adminConfig? true
// 'role' in regularConfig? false

// ---- ANSWER ----
// Spreading a ternary that yields either { key: value } or {} adds the
// property only in the true branch, since spreading {} contributes nothing.
