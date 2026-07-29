/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you make a copy of an object, and what does "shallow" mean?

// ---- EXPLANATION ----
// { ...original } and Object.assign({}, original) both create a new top-level
// object, so changing a top-level property no longer affects the original.
// But nested objects are still shared, because only their addresses were
// copied. That is what "shallow" means.

// ---- CODE ----
const originalSettings = {
  theme: "dark",
  notifications: { email: true, sms: false },
};

const copiedSettings = { ...originalSettings };

copiedSettings.theme = "light";                   // top level: independent
copiedSettings.notifications.email = false;       // nested: shared

console.log("original theme:", originalSettings.theme);
console.log("copied theme  :", copiedSettings.theme);
console.log("original nested email:", originalSettings.notifications.email);
console.log("nested object shared?", originalSettings.notifications === copiedSettings.notifications);

// ---- OUTPUT ----
// original theme: dark
// copied theme  : light
// original nested email: false
// nested object shared? true

// ---- ANSWER ----
// Spread or Object.assign copy the top level only - nested objects stay shared.
