/* =============================================================
   04-Conditionals / 07-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Write a function that puts a person into an age category: child, teen, adult
// or senior. Handle a negative age as invalid.

// ---- EXPLANATION ----
// The boundary values are the most important: 12, 13, 19, 20, 60.
// Getting >= vs > right matters, otherwise a one-year gap gets created.
// Always test with boundary values, not middle values.
// A negative age isn't realistic, so reject it with a guard clause.

// ---- CODE ----
function findAgeCategory(userAge) {
  if (userAge < 0) {
    return "invalid age";
  }
  if (userAge <= 12) {
    return "child";
  } else if (userAge <= 19) {
    return "teen";
  } else if (userAge < 60) {
    return "adult";
  } else {
    return "senior";
  }
}

const agesToTest = [-3, 0, 12, 13, 19, 20, 59, 60, 85];
for (const userAge of agesToTest) {
  console.log("age =", userAge, "->", findAgeCategory(userAge));
}

// ---- OUTPUT ----
// age = -3 -> invalid age
// age = 0 -> child
// age = 12 -> child
// age = 13 -> teen
// age = 19 -> teen
// age = 20 -> adult
// age = 59 -> adult
// age = 60 -> senior
// age = 85 -> senior

// ---- ANSWER ----
// Testing with boundary values (12, 13, 19, 20, 60) shows exactly whether >= or > is needed.
