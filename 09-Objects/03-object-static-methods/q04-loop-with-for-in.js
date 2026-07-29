/* =============================================================
   09-Objects / 03-object-static-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an object with for...in, and what does the loop variable hold?

// ---- BEKKHA (Bangla) ----
// for (const currentKey in obj) - ekhane currentKey holo KEY, value noy.
// Value pete hole obj[currentKey] likhte hobe. Notun ra ei jaygay bhul kore.
// for...in prototype chain-er enumerable key-o dhore, tai safety-r jonno
// bhitore Object.hasOwn check bosano bhalo abhyash.

// ---- CODE ----
const deviceInfo = {
  brand: "Sony",
  model: "WH-1000",
  price: 24000,
};

for (const currentKey in deviceInfo) {
  console.log(currentKey, "->", deviceInfo[currentKey]);
}

console.log("--- hasOwn guard soho ---");
for (const currentKey in deviceInfo) {
  if (!Object.hasOwn(deviceInfo, currentKey)) continue;
  console.log("own key:", currentKey);
}

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// for...in key dey (value noy), ar inherited key-o dhore - hasOwn guard rakho.
