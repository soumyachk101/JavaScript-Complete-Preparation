/* =============================================================
   03-Operators / 02-assignment / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you destructure nested structures safely?

// ---- EXPLANATION ----
// Patterns nest: { address: { city } } reaches one level deeper, and array and
// object patterns can be mixed freely.
// The trap is that destructuring a MISSING intermediate object throws, because
// you are reading a property of undefined.
// Two fixes: give the intermediate level a default ( address: { city } = {} ),
// or read it in two steps with optional chaining.
// Note that { address: { city } } binds "city" only - "address" itself is never
// created as a variable.

// ---- CODE ----
const apiResponse = {
  userId: 7,
  profile: { displayName: "Ada", address: { city: "London", zipCode: "E1" } },
  recentScores: [90, 85, 77],
};

const {
  profile: { displayName, address: { city } },
  recentScores: [bestScore, , worstScore],
} = apiResponse;

console.log("name:", displayName, "| city:", city);
console.log("best:", bestScore, "| third:", worstScore);
console.log("is 'profile' a variable? ->", typeof profile);

// Wrong way: the intermediate object is missing.
const brokenResponse = { userId: 8 };
try {
  const { profile: { displayName: brokenName } } = brokenResponse;
  console.log(brokenName);
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// Right way 1: default the intermediate level.
const { profile: { displayName: safeName = "unknown" } = {} } = brokenResponse;
console.log("with defaults:", safeName);

// Right way 2: optional chaining first.
const cityOrFallback = brokenResponse.profile?.address?.city ?? "no city";
console.log("optional chaining:", cityOrFallback);

// ---- OUTPUT ----
// name: Ada | city: London
// best: 90 | third: 77
// is 'profile' a variable? -> undefined
// caught: TypeError: Cannot read properties of undefined (reading 'displayName')
// with defaults: unknown
// optional chaining: no city

// ---- ANSWER ----
// Patterns nest freely, but default every intermediate level (or use ?.) so a
// missing object does not throw.
