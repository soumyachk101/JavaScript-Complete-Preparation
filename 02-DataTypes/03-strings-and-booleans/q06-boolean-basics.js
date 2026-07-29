/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the boolean type and where do boolean values come from?

// ---- EXPLANATION ----
// A boolean holds exactly true or false. You rarely type them by hand -
// they come out of comparisons (age >= 18), checks like Array.isArray, and
// methods like includes or startsWith.
// Name boolean variables with an is/has/can prefix so the code reads like a
// sentence.

// ---- CODE ----
const userAge = 25;
const isAdult = userAge >= 18;
const hasDiscount = false;
const permissionList = ["read", "write"];
const canWrite = permissionList.includes("write");

console.log("isAdult   :", isAdult, "|", typeof isAdult);
console.log("hasDiscount:", hasDiscount);
console.log("canWrite  :", canWrite);

if (isAdult && canWrite && !hasDiscount) {
  console.log("adult writer paying full price");
}

// ---- OUTPUT ----
// isAdult   : true | boolean
// hasDiscount: false
// canWrite  : true
// adult writer paying full price

// ---- ANSWER ----
// A type with only true and false, usually produced by comparisons and check
// methods; name them with is/has/can.
