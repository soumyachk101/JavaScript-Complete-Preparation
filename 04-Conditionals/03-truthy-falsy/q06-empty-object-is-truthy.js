/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q06
   ============================================================= */

// ---- QUESTION ----
// Is an empty object `{}` truthy or falsy, and why does `if (userProfile)`
// pass even when the profile has no properties at all?

// ---- BEKKHA (Bangla) ----
// {} truthy, karon object mattroi truthy - property thakuk ba na thakuk.
// API theke khali object ele if (userProfile) true dey, kintu data nei.
// Ekhane .length nei, tai Object.keys(obj).length lagbe.
// Ei fark na jana thakle "kichu nei" case ta chup kore pass kore jay.

// ---- CODE ----
const emptyProfile = {};
const filledProfile = { name: "Soumya", city: "Kolkata" };

console.log("emptyProfile =", emptyProfile, "-> Boolean =", Boolean(emptyProfile));
console.log("filledProfile =", filledProfile, "-> Boolean =", Boolean(filledProfile));

if (emptyProfile) {
  console.log("Bhul way -> if (emptyProfile) true, mone hocche profile bhora");
}

console.log("Object.keys(emptyProfile) =", Object.keys(emptyProfile));
console.log("Object.keys(filledProfile) =", Object.keys(filledProfile));

if (Object.keys(emptyProfile).length === 0) {
  console.log("Thik way -> emptyProfile te kono key nei");
}

if (Object.keys(filledProfile).length > 0) {
  console.log("Thik way -> filledProfile te ache", Object.keys(filledProfile).length, "ta key");
}

// ---- OUTPUT ----
// emptyProfile = {} -> Boolean = true
// filledProfile = { name: 'Soumya', city: 'Kolkata' } -> Boolean = true
// Bhul way -> if (emptyProfile) true, mone hocche profile bhora
// Object.keys(emptyProfile) = []
// Object.keys(filledProfile) = [ 'name', 'city' ]
// Thik way -> emptyProfile te kono key nei
// Thik way -> filledProfile te ache 2 ta key

// ---- UTTOR (short answer) ----
// {} truthy, karon sob object truthy.
// Khali object dhorte Object.keys(obj).length === 0 use koro.
