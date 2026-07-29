/* =============================================================
   04-Conditionals / 05-switch-statement / Q20
   ============================================================= */

// ---- QUESTION ----
// How can a plain lookup object replace a switch that only maps a key to a
// value, and what must you watch out for?

// ---- BEKKHA (Bangla) ----
// Switch jodi sudhu key -> value map kore, tahole ekta object-i jothestho.
// Object lookup choto, porte sohoj, ar notun option add kora sohoj.
// Fallback-er jonno ?? operator diye default value dao.
// Sabdhan: "toString" ba "constructor" er moto inherited key-o match kore jete pare.
// Tai Object.hasOwn() diye check kora ba Map use kora nirapod.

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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Sudhu key -> value map hole object lookup switch-er cheye choto ar porishkar.
// Inherited key theke bachte Object.hasOwn() ba Map use koro.
