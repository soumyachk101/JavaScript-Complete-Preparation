/* =============================================================
   05-Loops / 07-array-loop-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// What does every() return for an empty array, and why?

// ---- EXPLANATION ----
// every() asks "do ALL elements meet the condition?". It stops as soon as
// it finds the first false. Big trap: every() on an empty array returns
// TRUE. This isn't a bug — mathematically it's called "vacuously true",
// meaning "there are no elements, so no element breaks the rule". Handle
// this case separately in validation code.

// ---- CODE ----
const ageList = [22, 30, 17];

const isEveryoneAdult = ageList.every((currentAge) => {
  console.log("checking:", currentAge);
  return currentAge >= 18;
});

console.log("is everyone an adult?", isEveryoneAdult);
console.log("every() on an empty array:", [].every((currentAge) => currentAge >= 18));

// ---- OUTPUT ----
// checking: 22
// checking: 30
// checking: 17
// is everyone an adult? false
// every() on an empty array: true

// ---- ANSWER ----
// every = "all elements?" -> boolean; always true for an empty array, so check that case separately.
