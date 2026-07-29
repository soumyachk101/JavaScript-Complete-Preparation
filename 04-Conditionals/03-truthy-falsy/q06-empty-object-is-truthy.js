/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q06
   ============================================================= */

// ---- QUESTION ----
// Is an empty object `{}` truthy or falsy, and why does `if (userProfile)`
// pass even when the profile has no properties at all?

// ---- EXPLANATION ----
// `{}` is truthy, because objects are always truthy - whether they have
// properties or not.
// If an empty object comes back from an API, `if (userProfile)` gives true,
// even though there's no data.
// There's no `.length` here, so `Object.keys(obj).length` is needed instead.
// Not knowing this difference lets an "empty" case silently pass through.

// ---- CODE ----
const emptyProfile = {};
const filledProfile = { name: "Soumya", city: "Kolkata" };

console.log("emptyProfile =", emptyProfile, "-> Boolean =", Boolean(emptyProfile));
console.log("filledProfile =", filledProfile, "-> Boolean =", Boolean(filledProfile));

if (emptyProfile) {
  console.log("Wrong way -> if (emptyProfile) is true, looks like the profile has data");
}

console.log("Object.keys(emptyProfile) =", Object.keys(emptyProfile));
console.log("Object.keys(filledProfile) =", Object.keys(filledProfile));

if (Object.keys(emptyProfile).length === 0) {
  console.log("Right way -> emptyProfile has no keys");
}

if (Object.keys(filledProfile).length > 0) {
  console.log("Right way -> filledProfile has", Object.keys(filledProfile).length, "keys");
}

// ---- OUTPUT ----
// emptyProfile = {} -> Boolean = true
// filledProfile = { name: 'Soumya', city: 'Kolkata' } -> Boolean = true
// Wrong way -> if (emptyProfile) is true, looks like the profile has data
// Object.keys(emptyProfile) = []
// Object.keys(filledProfile) = [ 'name', 'city' ]
// Right way -> emptyProfile has no keys
// Right way -> filledProfile has 2 keys

// ---- ANSWER ----
// {} is truthy, because all objects are truthy.
// To detect an empty object, use Object.keys(obj).length === 0.
