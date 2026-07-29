/* =============================================================
   05-Loops / 07-array-loop-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// What does some() return, and when does it stop checking?

// ---- EXPLANATION ----
// some() asks "does at least one element meet the condition?" and returns
// true/false. It stops as soon as it finds the first true — meaning it's a
// loop with a break built in. Trap: some() on an empty array ALWAYS
// returns false. some() is better than filter(...).length > 0 because it
// doesn't need to scan the whole array.

// ---- CODE ----
const scoreList = [45, 88, 32];

const hasPassingScore = scoreList.some((currentScore) => {
  console.log("checking:", currentScore);
  return currentScore >= 80;
});

console.log("did anyone pass?", hasPassingScore);
console.log("some() on an empty array:", [].some((currentScore) => currentScore > 0));

// ---- OUTPUT ----
// checking: 45
// checking: 88
// did anyone pass? true
// some() on an empty array: false

// ---- ANSWER ----
// some = "at least one?" -> boolean, stops at the first true, false for an empty array.
