/* =============================================================
   03-Operators / 02-assignment / Q06
   ============================================================= */

// ---- QUESTION ----
// What does ||= do, and why does it misfire on 0 and ""?

// ---- EXPLANATION ----
// "target ||= value" assigns only when target is FALSY, so it is shorthand for
// "target = target || value".
// Falsy means 0, "", false, null, undefined and NaN - so a legitimate volume of
// 0 or an intentionally empty label gets overwritten by the default.
// It also short-circuits: when target is already truthy the right side is never
// evaluated, so no function on the right runs.
// Use ||= only when every falsy value really should be replaced; otherwise use ??=.

// ---- CODE ----
const userPreferences = { volume: 0, nickname: "", theme: "dark", retries: null };

const orAssigned = { ...userPreferences };
orAssigned.volume ||= 50;
orAssigned.nickname ||= "Anonymous";
orAssigned.theme ||= "light";
orAssigned.retries ||= 3;
console.log("after ||= :", JSON.stringify(orAssigned));

const nullishAssigned = { ...userPreferences };
nullishAssigned.volume ??= 50;
nullishAssigned.nickname ??= "Anonymous";
nullishAssigned.theme ??= "light";
nullishAssigned.retries ??= 3;
console.log("after ??= :", JSON.stringify(nullishAssigned));

// Short-circuit proof: the right side does not run when the target is truthy.
function expensiveDefault() {
  console.log("  -> expensiveDefault() ran");
  return "computed";
}
let cachedLabel = "already set";
cachedLabel ||= expensiveDefault();
console.log("truthy target, label:", cachedLabel);

let emptyLabel = "";
emptyLabel ||= expensiveDefault();
console.log("falsy target, label :", emptyLabel);

// ---- OUTPUT ----
// after ||= : {"volume":50,"nickname":"Anonymous","theme":"dark","retries":3}
// after ??= : {"volume":0,"nickname":"","theme":"dark","retries":3}
// truthy target, label: already set
//   -> expensiveDefault() ran
// falsy target, label : computed

// ---- ANSWER ----
// ||= assigns whenever the target is falsy, so it wrongly replaces 0, "" and
// false; reach for ??= when those are valid values.
