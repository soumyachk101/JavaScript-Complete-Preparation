/* =============================================================
   04-Conditionals / 04-ternary-operator / Q13
   ============================================================= */

// ---- QUESTION ----
// How does putting a ternary directly inside a return statement shorten a
// function that only decides between two values?

// ---- BEKKHA (Bangla) ----
// return-e ternary dile ek line-ei kaj shesh, temporary variable lage na.
// if / else diye lekhle 5-6 line lage, ternary-te 1 line.
// Kintu logic complicated hole if / else-i porishkar thake.
// Mone rakho: return-er por ternary evaluate hoye tar value return hoy.

// ---- CODE ----
// Long version
function isAdultLong(userAge) {
  if (userAge >= 18) {
    return true;
  } else {
    return false;
  }
}

// Ternary version
function isAdultTernary(userAge) {
  return userAge >= 18 ? true : false;
}

// Even better: the comparison already gives a boolean
function isAdultBest(userAge) {
  return userAge >= 18;
}

console.log("long    (20) ->", isAdultLong(20));
console.log("ternary (20) ->", isAdultTernary(20));
console.log("best    (20) ->", isAdultBest(20));
console.log("best    (10) ->", isAdultBest(10));

// ---- OUTPUT ----
// long    (20) -> true
// ternary (20) -> true
// best    (20) -> true
// best    (10) -> false

// ---- UTTOR (short answer) ----
// return condition ? a : b likhle function ek line-e neme ashe.
// Sudhu true / false lagle comparison-tai direct return koro.
