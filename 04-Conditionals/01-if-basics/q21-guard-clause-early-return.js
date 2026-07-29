/* =============================================================
   04-Conditionals / 01-if-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// What is the guard clause (early return) pattern inside a function, and how
// does it keep code flatter than deeply nested `if` statements?

// ---- EXPLANATION ----
// A guard clause means checking for bad/empty cases right at the start of a
// function and returning immediately.
// This keeps the main logic flat at the end - no mountain of nested ifs needed.
// Once a `return` executes, the function stops right there, no line after it runs.
// Each later guard is only evaluated after the earlier guards have passed.
// This makes larger functions much easier to read and debug.

// ---- CODE ----
function getDiscount(userAge, isMember) {
  if (typeof userAge !== "number") {
    console.log("Guard 1: userAge is not a number -> early return");
    return 0;
  }

  if (userAge < 0) {
    console.log("Guard 2: userAge is negative -> early return");
    return 0;
  }

  if (!isMember) {
    console.log("Guard 3: not a member -> early return");
    return 0;
  }

  console.log("All guards passed -> main logic runs");
  if (userAge >= 60) {
    return 30;
  }
  return 10;
}

console.log("Result 1:", getDiscount("twenty", true));
console.log("Result 2:", getDiscount(-5, true));
console.log("Result 3:", getDiscount(25, false));
console.log("Result 4:", getDiscount(25, true));
console.log("Result 5:", getDiscount(70, true));

// ---- OUTPUT ----
// Guard 1: userAge is not a number -> early return
// Result 1: 0
// Guard 2: userAge is negative -> early return
// Result 2: 0
// Guard 3: not a member -> early return
// Result 3: 0
// All guards passed -> main logic runs
// Result 4: 10
// All guards passed -> main logic runs
// Result 5: 30

// ---- ANSWER ----
// A guard clause catches bad cases early and returns immediately.
// This reduces nesting and keeps the main logic flat at the end of the function.
