/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you correctly write chained range checks in an `if / else if` chain
// using the `&&` operator?

// ---- EXPLANATION ----
// For a range check, you always need to combine two separate comparisons with &&.
// For example: `userAge >= 18 && userAge <= 60` -- true only if both are true.
// In a chain, an earlier branch already filters out larger values, so the upper
// bound doesn't need to be repeated below - but writing it makes the code clearer.
// Below, we loop through each age and print the chain's result.

// ---- CODE ----
const ageList = [5, 17, 18, 40, 60, 61, 95];
console.log("ageList =", ageList.join(", "));

for (let index = 0; index < ageList.length; index++) {
  const userAge = ageList[index];
  let category = "";

  if (userAge >= 0 && userAge <= 12) {
    category = "child";
  } else if (userAge >= 13 && userAge <= 17) {
    category = "teen";
  } else if (userAge >= 18 && userAge <= 60) {
    category = "adult";
  } else if (userAge > 60) {
    category = "senior";
  } else {
    category = "invalid age";
  }

  console.log("userAge " + userAge + " -> " + category);
}

const testAge = 95;
console.log("Wrong way (18 <= testAge <= 60) =", 18 <= testAge <= 60);
console.log("Right way (testAge >= 18 && testAge <= 60) =", testAge >= 18 && testAge <= 60);

// ---- OUTPUT ----
// ageList = 5, 17, 18, 40, 60, 61, 95
// userAge 5 -> child
// userAge 17 -> teen
// userAge 18 -> adult
// userAge 40 -> adult
// userAge 60 -> adult
// userAge 61 -> senior
// userAge 95 -> senior
// Wrong way (18 <= testAge <= 60) = true
// Right way (testAge >= 18 && testAge <= 60) = false

// ---- ANSWER ----
// A range check means combining two comparisons with &&: value >= low && value <= high.
// Using this form in each branch of the chain gives correct results for every age.
