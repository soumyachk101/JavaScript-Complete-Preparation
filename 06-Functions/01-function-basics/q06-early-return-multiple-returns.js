/* =============================================================
   06-Functions / 01-function-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens to the rest of the code after a return statement runs?

// ---- EXPLANATION ----
// As soon as return executes, the function ends immediately - nothing below it runs.
// A function can have multiple return statements, but whichever runs first wins.
// Early return can be used to write guard clauses, which reduces nested ifs.
// Bug: if someone puts a log below a return, they might think "the log isn't working" - it's actually unreachable.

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
  console.log("this line runs");
  return "done";
  console.log("this line never runs");
}

console.log("unreachableDemo ->", unreachableDemo());

// ---- OUTPUT ----
// age -5 -> invalid age
// age 12 -> minor
// age 30 -> adult
// age 70 -> senior
// this line runs
// unreachableDemo -> done

// ---- ANSWER ----
// The function ends at the first return, and anything after it becomes dead code.
