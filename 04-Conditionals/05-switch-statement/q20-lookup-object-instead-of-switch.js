/* =============================================================
   04-Conditionals / 05-switch-statement / Q20
   ============================================================= */

// ---- QUESTION ----
// How can a plain lookup object replace a switch that only maps a key to a
// value, and what must you watch out for?

// ---- EXPLANATION ----
// If a switch only maps key -> value, then an object alone is enough.
// An object lookup is short, easy to read, and easy to add new options to.
// Use the `??` operator to give a fallback default value.
// Careful: inherited keys like "toString" or "constructor" can also match.
// So checking with Object.hasOwn() or using a Map is safer.

// ---- CODE ----
function feeWithSwitch(membershipType) {
  switch (membershipType) {
    case "silver":
      return 100;
    case "gold":
      return 200;
    case "platinum":
      return 500;
    default:
      return 0;
  }
}

const membershipFees = { silver: 100, gold: 200, platinum: 500 };
function feeWithLookup(membershipType) {
  return membershipFees[membershipType] ?? 0;
}

for (const membershipType of ["silver", "gold", "platinum", "bronze"]) {
  console.log(membershipType, "-> switch:", feeWithSwitch(membershipType), "| lookup:", feeWithLookup(membershipType));
}

console.log("trap -> membershipFees['toString'] is:", typeof membershipFees["toString"]);
function safeFee(membershipType) {
  return Object.hasOwn(membershipFees, membershipType) ? membershipFees[membershipType] : 0;
}
console.log("safeFee('toString') ->", safeFee("toString"));

// ---- OUTPUT ----
// silver -> switch: 100 | lookup: 100
// gold -> switch: 200 | lookup: 200
// platinum -> switch: 500 | lookup: 500
// bronze -> switch: 0 | lookup: 0
// trap -> membershipFees['toString'] is: function
// safeFee('toString') -> 0

// ---- ANSWER ----
// For a plain key -> value mapping, an object lookup is shorter and cleaner than a switch.
// To avoid inherited keys, use Object.hasOwn() or a Map.
