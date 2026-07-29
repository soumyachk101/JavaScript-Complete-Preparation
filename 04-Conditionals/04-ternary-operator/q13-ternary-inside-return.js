/* =============================================================
   04-Conditionals / 04-ternary-operator / Q13
   ============================================================= */

// ---- QUESTION ----
// How does putting a ternary directly inside a return statement shorten a
// function that only decides between two values?

// ---- EXPLANATION ----
// Putting a ternary in a return finishes the job in one line, no temporary variable needed.
// Writing it with if/else takes 5-6 lines, the ternary takes 1.
// But if the logic gets complicated, if/else stays clearer.
// Remember: after return, the ternary is evaluated and its value is returned.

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

// ---- ANSWER ----
// Writing return condition ? a : b brings the function down to one line.
// If you just need true/false, return the comparison directly.
