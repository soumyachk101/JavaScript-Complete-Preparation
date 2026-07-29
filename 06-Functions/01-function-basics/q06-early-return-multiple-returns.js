/* =============================================================
   06-Functions / 01-function-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens to the rest of the code after a return statement runs?

// ---- BEKKHA (Bangla) ----
// return chola matroi function tokhoni sesh - tar niche jaa ache kichui chole na.
// Ek function-e onek return thakte pare, kintu jeta age chole sheita-i jitbe.
// Early return use kore guard clause lekha jay, tate nested if kome jay.
// Bug: log return-er niche rekhe keu bhabe "log kaj korche na" - asole unreachable.

// ---- CODE ----
function checkAgeGroup(userAge) {
  if (userAge < 0) {
    return "invalid age";
  }
  if (userAge < 18) {
    return "minor";
  }
  if (userAge < 60) {
    return "adult";
  }
  return "senior";
}

console.log("age -5 ->", checkAgeGroup(-5));
console.log("age 12 ->", checkAgeGroup(12));
console.log("age 30 ->", checkAgeGroup(30));
console.log("age 70 ->", checkAgeGroup(70));

function unreachableDemo() {
  console.log("ei line chole");
  return "sesh";
  console.log("ei line kokhono chole na");
}

console.log("unreachableDemo ->", unreachableDemo());

// ---- OUTPUT ----
// age -5 -> invalid age
// age 12 -> minor
// age 30 -> adult
// age 70 -> senior
// ei line chole
// unreachableDemo -> sesh

// ---- UTTOR (short answer) ----
// Prothom return-ei function sesh, tar porer code dead code hoye jay.
