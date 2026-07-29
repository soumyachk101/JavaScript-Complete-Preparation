/* =============================================================
   04-Conditionals / 01-if-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// What is the guard clause (early return) pattern inside a function, and how
// does it keep code flatter than deeply nested `if` statements?

// ---- BEKKHA (Bangla) ----
// Guard clause mane function-er sururei bhul/khali case gulo check kore
// sathe sathe return kore dewa.
// Ete main logic ta shesh-e ek dom flat thake - nested if-er pahar lage na.
// return hitte function tokhoni thame, nicher kono line ar cholé na.
// Poro-r protita guard age-r guard pass korar por-i evaluate hoy.
// Eta boro function-e read korte ar debug korte onek soja kore dey.

// ---- CODE ----
function getDiscount(userAge, isMember) {
  if (typeof userAge !== "number") {
    console.log("Guard 1: userAge number noy -> early return");
    return 0;
  }

  if (userAge < 0) {
    console.log("Guard 2: userAge negative -> early return");
    return 0;
  }

  if (!isMember) {
    console.log("Guard 3: member noy -> early return");
    return 0;
  }

  console.log("Sob guard pass -> main logic cholé");
  if (userAge >= 60) {
    return 30;
  }
  return 10;
}

console.log("Result 1:", getDiscount("bish", true));
console.log("Result 2:", getDiscount(-5, true));
console.log("Result 3:", getDiscount(25, false));
console.log("Result 4:", getDiscount(25, true));
console.log("Result 5:", getDiscount(70, true));

// ---- OUTPUT ----
// Guard 1: userAge number noy -> early return
// Result 1: 0
// Guard 2: userAge negative -> early return
// Result 2: 0
// Guard 3: member noy -> early return
// Result 3: 0
// Sob guard pass -> main logic cholé
// Result 4: 10
// Sob guard pass -> main logic cholé
// Result 5: 30

// ---- UTTOR (short answer) ----
// Guard clause mane kharap case age dhore sathe sathe return kore dewa.
// Ete nesting kome jay ar main logic function-er sese flat hoye thake.
