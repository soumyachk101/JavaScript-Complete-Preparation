/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you make a real deep copy, where nothing is shared?

// ---- EXPLANATION ----
// structuredClone(value) is the built-in answer in modern Node and browsers.
// It recreates every level, so no nested object is shared, and unlike the JSON
// trick it also handles Date, Map, Set and circular references.
// It cannot clone functions - those throw a DataCloneError.

// ---- CODE ----
const originalSettings = {
  theme: "dark",
  notifications: { email: true, sms: false },
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
};

const deepCopy = structuredClone(originalSettings);
deepCopy.notifications.email = false;

console.log("original nested email:", originalSettings.notifications.email);
console.log("copy nested email    :", deepCopy.notifications.email);
console.log("nested object shared?", originalSettings.notifications === deepCopy.notifications);
console.log("Date survived as a Date?", deepCopy.createdAt instanceof Date);

try {
  structuredClone({ handler: function () {} });
} catch (error) {
  console.log("cloning a function:", error.name);
}

// ---- OUTPUT ----
// original nested email: true
// copy nested email    : false
// nested object shared? false
// Date survived as a Date? true
// cloning a function: DataCloneError

// ---- ANSWER ----
// structuredClone() copies every level and keeps Dates, Maps and Sets, but it
// cannot clone functions.
