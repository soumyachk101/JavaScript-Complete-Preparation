/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q21
   ============================================================= */

// ---- QUESTION ----
// What is the difference in meaning between `if (value)` and
// `if (value !== undefined)`, and when does choosing the wrong one create a bug?

// ---- EXPLANATION ----
// `if (value)` asks: "is value truthy or not?"
// `if (value !== undefined)` asks: "has value actually been set?"
// 0, "", false - these ARE set, but they're falsy.
// So `if (value)` misses them, `if (value !== undefined)` catches them.
// For settings, counters, checkboxes - knowing "has it been set" matters more.
// null is also caught by `!== undefined`, so use `!= null` if you need to exclude it too.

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

console.log("Wrong way: volume is 0 but it's being treated as 'not set'");
if (settingsFromServer.volume) {
  console.log("  volume is set");
} else {
  console.log("  volume is not set (BUG, it's actually set to 0)");
}

console.log("Right way:");
if (settingsFromServer.volume !== undefined) {
  console.log("  volume is set, value =", settingsFromServer.volume);
}

// ---- OUTPUT ----
// volume -> if (value): false | value !== undefined: true
// label -> if (value): false | value !== undefined: true
// darkMode -> if (value): false | value !== undefined: true
// missing -> if (value): false | value !== undefined: false
// notThere -> if (value): false | value !== undefined: false
// Wrong way: volume is 0 but it's being treated as 'not set'
//   volume is not set (BUG, it's actually set to 0)
// Right way:
//   volume is set, value = 0

// ---- ANSWER ----
// if (value) checks truthiness, if (value !== undefined) checks existence.
// Even when 0, "", false are set, if (value) treats them as "missing" - use !== undefined instead.
