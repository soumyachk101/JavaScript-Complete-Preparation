/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the object spread operator merge two objects?

// ---- EXPLANATION ----
// "{ ...objectA, ...objectB }" copies each source object's own enumerable keys
// into a brand new object, left to right.
// Neither source is modified, which makes it the standard way to apply user
// settings on top of defaults without mutating either one.
// Common trap: it is a merge of TOP-LEVEL keys only. A nested object in objectB
// replaces the whole nested object from objectA rather than merging into it.

// ---- CODE ----
const defaultSettings = {
  theme: "light",
  notifications: { email: true, sms: true },
  autoSave: true,
};
const userSettings = {
  theme: "dark",
  notifications: { email: false },
};

const finalSettings = { ...defaultSettings, ...userSettings };

console.log("finalSettings.theme:", finalSettings.theme);
console.log("finalSettings.autoSave:", finalSettings.autoSave);
console.log("finalSettings.notifications:", finalSettings.notifications);
console.log("sms default was lost:", finalSettings.notifications.sms);

// Both sources are untouched.
console.log("defaultSettings.theme still:", defaultSettings.theme);

// Merging one level deeper has to be done by hand.
const deeperMerge = {
  ...defaultSettings,
  ...userSettings,
  notifications: { ...defaultSettings.notifications, ...userSettings.notifications },
};
console.log("deeperMerge.notifications:", deeperMerge.notifications);

// ---- OUTPUT ----
// finalSettings.theme: dark
// finalSettings.autoSave: true
// finalSettings.notifications: { email: false }
// sms default was lost: undefined
// defaultSettings.theme still: light
// deeperMerge.notifications: { email: false, sms: true }

// ---- ANSWER ----
// It copies own enumerable keys of each source into a new object left to right,
// merging only top-level keys - nested objects are replaced, not merged.
