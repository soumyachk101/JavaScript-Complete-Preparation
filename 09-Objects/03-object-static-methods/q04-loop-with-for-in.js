/* =============================================================
   09-Objects / 03-object-static-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an object with for...in, and what does the loop variable hold?

// ---- EXPLANATION ----
// for (const currentKey in obj) — here currentKey holds the KEY, not the value.
// To get the value, you have to write obj[currentKey]. Beginners often get
// this wrong.
// for...in also picks up enumerable keys from the prototype chain, so as a
// safety practice, it's good to add an Object.hasOwn check inside.

// ---- CODE ----
const deviceInfo = {
  brand: "Sony",
  model: "WH-1000",
  price: 24000,
};

for (const currentKey in deviceInfo) {
  console.log(currentKey, "->", deviceInfo[currentKey]);
}

console.log("--- with a hasOwn guard ---");
for (const currentKey in deviceInfo) {
  if (!Object.hasOwn(deviceInfo, currentKey)) continue;
  console.log("own key:", currentKey);
}

// ---- OUTPUT ----
// brand -> Sony
// model -> WH-1000
// price -> 24000
// --- with a hasOwn guard ---
// own key: brand
// own key: model
// own key: price

// ---- ANSWER ----
// for...in gives keys (not values), and picks up inherited keys too — add a hasOwn guard.
