/* =============================================================
   04-Conditionals / 07-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Write a BMI calculator that computes weight divided by height squared and then
// reports the category: underweight, normal, overweight or obese.

// ---- EXPLANATION ----
// BMI = weight (kg) / (height in metres)^2.
// The result comes out as a decimal, so printing with toFixed(1) keeps the output predictable.
// The category needs a range chain, ordered from smallest to largest.
// Trap: a height of 0 gives Infinity, so validate it first.

// ---- CODE ----
function findBmiCategory(weightKg, heightMetre) {
  if (heightMetre <= 0 || weightKg <= 0) {
    return { bmi: null, category: "invalid input" };
  }
  const bmiValue = weightKg / (heightMetre * heightMetre);

  let category;
  if (bmiValue < 18.5) {
    category = "underweight";
  } else if (bmiValue < 25) {
    category = "normal";
  } else if (bmiValue < 30) {
    category = "overweight";
  } else {
    category = "obese";
  }
  return { bmi: Number(bmiValue.toFixed(1)), category: category };
}

const peopleToTest = [
  [45, 1.7],
  [65, 1.7],
  [80, 1.7],
  [95, 1.7],
  [70, 0],
];

for (const person of peopleToTest) {
  const result = findBmiCategory(person[0], person[1]);
  console.log("weight =", person[0], "kg | height =", person[1], "m -> bmi =", result.bmi, "|", result.category);
}

// ---- OUTPUT ----
// weight = 45 kg | height = 1.7 m -> bmi = 15.6 | underweight
// weight = 65 kg | height = 1.7 m -> bmi = 22.5 | normal
// weight = 80 kg | height = 1.7 m -> bmi = 27.7 | overweight
// weight = 95 kg | height = 1.7 m -> bmi = 32.9 | obese
// weight = 70 kg | height = 0 m -> bmi = null | invalid input

// ---- ANSWER ----
// BMI = weight / (height * height), then a range chain decides the category.
// A height of 0 gives Infinity, so validate it first.
