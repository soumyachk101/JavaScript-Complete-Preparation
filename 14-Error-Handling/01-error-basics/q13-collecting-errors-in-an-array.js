/* =============================================================
   14-Error-Handling / 01-error-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you collect several errors instead of stopping at the first one?

// ---- EXPLANATION ----
// Since errors are values, you can push them into an array and keep going.
// This is what form validation needs: a user wants every problem listed at
// once, not one per submission. At the end you inspect the array's length to
// decide whether the operation succeeded. The trap is building the list and
// then forgetting to check it, so the failures are gathered but never acted on.

// ---- CODE ----
function validateAccount(account) {
  const collectedErrors = [];

  if (!account.username) {
    collectedErrors.push(new Error("username is required"));
  }
  if (!account.email || !account.email.includes("@")) {
    collectedErrors.push(new Error("email must contain @"));
  }
  if (typeof account.age !== "number") {
    collectedErrors.push(new TypeError("age must be a number"));
  }
  return collectedErrors;
}

const brokenAccount = { username: "", email: "nowhere", age: "old" };
const problems = validateAccount(brokenAccount);

console.log("problem count:", problems.length);
for (const problem of problems) {
  console.log(" -", problem.name + ":", problem.message);
}

const validAccount = { username: "asha", email: "asha@example.com", age: 30 };
console.log("valid account problems:", validateAccount(validAccount).length);

// ---- OUTPUT ----
// problem count: 3
//  - Error: username is required
//  - Error: email must contain @
//  - TypeError: age must be a number
// valid account problems: 0

// ---- ANSWER ----
// Push errors into an array to report every problem at once, then check the
// array's length to decide whether the operation passed.
