/* =============================================================
   05-Loops / 06-nested-loops / Q18
   ============================================================= */

// ---- QUESTION ----
// How can the same pair-sum problem be solved with a single loop and a Set, and
// how much less work is that?

// ---- EXPLANATION ----
// Instead of comparing every value with every other value, walk the array once
// and remember the values already seen inside a Set.
// For each value the partner needed to reach the target is targetSum minus that
// value, and a Set can answer "have I seen it?" in constant time.
// That turns the nested O(n squared) scan into a single O(n) pass, and the step
// counter printed below makes the difference in work visible side by side.

// ---- CODE ----
const numberList = [2, 4, 3, 7, 5, 1];
const targetSum = 9;

let nestedStepCount = 0;
for (let firstIndex = 0; firstIndex < numberList.length; firstIndex++) {
  for (let secondIndex = firstIndex + 1; secondIndex < numberList.length; secondIndex++) {
    nestedStepCount++;
  }
}

let singlePassStepCount = 0;
const seenValues = new Set();
for (const currentValue of numberList) {
  singlePassStepCount++;
  const neededPartner = targetSum - currentValue;
  if (seenValues.has(neededPartner)) {
    console.log("pair found:", neededPartner, "+", currentValue);
  }
  seenValues.add(currentValue);
}

console.log("nested loop steps:", nestedStepCount);
console.log("single pass steps:", singlePassStepCount);

// ---- OUTPUT ----
// pair found: 2 + 7
// pair found: 4 + 5
// nested loop steps: 15
// single pass steps: 6

// ---- ANSWER ----
// Keep the seen values in a Set and look up targetSum minus the current value,
// which solves it in one O(n) pass instead of an O(n squared) nested scan.
