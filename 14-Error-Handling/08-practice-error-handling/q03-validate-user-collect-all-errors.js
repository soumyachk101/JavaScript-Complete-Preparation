/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you write a validateUser function that reports every problem at once
// instead of throwing on the very first bad field?

// ---- EXPLANATION ----
// Throwing on the first failure means the user fixes one field, resubmits, and
// discovers the next problem. Collecting messages into an array and returning
// them lets the caller show the whole list in one pass.
// Order the checks so a type check runs before a range check on the same
// field, otherwise a missing value produces a confusing second message.

// ---- CODE ----
function validateUser(candidateUser) {
  const collectedProblems = [];

  if (typeof candidateUser.name !== "string" || candidateUser.name.trim() === "") {
    collectedProblems.push("name must be a non-empty string");
  }
  if (typeof candidateUser.age !== "number" || Number.isNaN(candidateUser.age)) {
    collectedProblems.push("age must be a number");
  } else if (candidateUser.age < 18) {
    collectedProblems.push("age must be at least 18");
  }
  if (typeof candidateUser.email !== "string" || !candidateUser.email.includes("@")) {
    collectedProblems.push("email must contain an @ sign");
  }

  return collectedProblems;
}

const goodUser = { name: "Nadia", age: 31, email: "nadia@example.com" };
const emptyUser = { name: "   ", age: "twelve", email: "nope" };
const youngUser = { name: "Ravi", age: 15, email: "ravi@example.com" };

console.log("good user problems:", validateUser(goodUser).length);
console.log("empty user problems:", validateUser(emptyUser).length);
for (const problem of validateUser(emptyUser)) {
  console.log("  -", problem);
}
console.log("young user problems:", validateUser(youngUser).length);
for (const problem of validateUser(youngUser)) {
  console.log("  -", problem);
}
console.log("is the good user valid?", validateUser(goodUser).length === 0);

// ---- OUTPUT ----
// good user problems: 0
// empty user problems: 3
//   - name must be a non-empty string
//   - age must be a number
//   - email must contain an @ sign
// young user problems: 1
//   - age must be at least 18
// is the good user valid? true

// ---- ANSWER ----
// Pushing messages into an array and returning it reports every broken field
// in one pass, instead of revealing them one throw at a time.
