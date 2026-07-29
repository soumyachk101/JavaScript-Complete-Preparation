/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q03
   ============================================================= */

// ---- QUESTION ----
// Why does deep access crash, and how was it guarded before optional chaining?

// ---- EXPLANATION ----
// Reading a missing key gives undefined, which is fine. The crash comes one
// step later: reading a property OF undefined throws a TypeError.
// The old fix was to check every level with && so the chain stops early.
// Real-world use: an API that sometimes omits a whole section of the payload.
// The common trap: && stops on ANY falsy value, so an empty string or 0 in the
// middle also stops the chain even though the object really is there.

// ---- CODE ----
const accountRecord = { userName: "riya", contact: null };

console.log("missing key is just undefined =", accountRecord.address);

try {
  console.log(accountRecord.address.city);
} catch (accessError) {
  console.log("caught error ->", accessError.message);
}

const safeCity = accountRecord.address && accountRecord.address.city;
console.log("guarded with && =", safeCity);

const settingsRecord = { theme: "", limits: { maxItems: 10 } };
console.log("empty string stops the chain too =", settingsRecord.theme && settingsRecord.theme.length);

// ---- OUTPUT ----
// missing key is just undefined = undefined
// caught error -> Cannot read properties of undefined (reading 'city')
// guarded with && = undefined
// empty string stops the chain too = 

// ---- ANSWER ----
// Reading a property of undefined throws; the old guard was
// object.level1 && object.level1.level2, which also short-circuits on any falsy value.
