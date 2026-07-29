/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q21
   ============================================================= */

// ---- QUESTION ----
// What is the difference in meaning between `if (value)` and
// `if (value !== undefined)`, and when does choosing the wrong one create a bug?

// ---- BEKKHA (Bangla) ----
// if (value) prosno kore: "value truthy ki na?"
// if (value !== undefined) prosno kore: "value set kora hoyeche ki na?"
// 0, "", false - egulo SET kora ache kintu falsy.
// Tai if (value) egulo miss kore, if (value !== undefined) egulo dhore.
// Settings, counter, checkbox - ekhane "set kora hoyeche ki na" jana beshi dorkari.
// null-o set kora dhora hoy !== undefined-e, tai dorkar hole `!= null` likho.

// ---- CODE ----
const settingsFromServer = { volume: 0, label: "", darkMode: false, missing: undefined };

const keysToCheck = ["volume", "label", "darkMode", "missing", "notThere"];

for (let index = 0; index < keysToCheck.length; index++) {
  const currentKey = keysToCheck[index];
  const currentValue = settingsFromServer[currentKey];
  const truthyCheck = Boolean(currentValue);
  const definedCheck = currentValue !== undefined;
  console.log(currentKey, "-> if (value):", truthyCheck, "| value !== undefined:", definedCheck);
}

console.log("Bhul way: volume 0 hoyeo 'set kora nei' bola hocche");
if (settingsFromServer.volume) {
  console.log("  volume set ache");
} else {
  console.log("  volume set nei (BUG, asole 0 set kora ache)");
}

console.log("Thik way:");
if (settingsFromServer.volume !== undefined) {
  console.log("  volume set ache, value =", settingsFromServer.volume);
}

// ---- OUTPUT ----
// volume -> if (value): false | value !== undefined: true
// label -> if (value): false | value !== undefined: true
// darkMode -> if (value): false | value !== undefined: true
// missing -> if (value): false | value !== undefined: false
// notThere -> if (value): false | value !== undefined: false
// Bhul way: volume 0 hoyeo 'set kora nei' bola hocche
//   volume set nei (BUG, asole 0 set kora ache)
// Thik way:
//   volume set ache, value = 0

// ---- UTTOR (short answer) ----
// if (value) truthiness dekhe, if (value !== undefined) existence dekhe.
// 0, "", false set kora thakleo if (value) egulo "nei" bole - tokhon !== undefined use koro.
