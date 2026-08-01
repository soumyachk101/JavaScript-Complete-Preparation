/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you build an AggregateError yourself to report several validation
// failures in one throw?

// ---- EXPLANATION ----
// The constructor takes the list of errors first and the summary message
// second: new AggregateError(errors, message). That argument order surprises
// people, because every other error type takes the message first.
// Collecting all failures and throwing once is much friendlier than throwing on
// the first bad field, since the user sees every problem in a single pass.
// The errors array can hold any values, but keeping real Error objects means
// each entry still has a name and a message.

// ---- CODE ----
function validateSignupForm(formValues) {
  const validationFailures = [];

  if (typeof formValues.username !== "string") {
    validationFailures.push(new TypeError("username must be a string"));
  }
  if (formValues.age < 0 || formValues.age > 130) {
    validationFailures.push(new RangeError("age must be between 0 and 130"));
  }
  if (!String(formValues.email).includes("@")) {
    validationFailures.push(new Error("email must contain @"));
  }

  if (validationFailures.length > 0) {
    throw new AggregateError(validationFailures, "signup form is invalid");
  }
  return "form accepted";
}

try {
  validateSignupForm({ username: 42, age: 200, email: "nope" });
} catch (error) {
  console.log("name        :", error.name);
  console.log("message     :", error.message);
  console.log("failure count:", error.errors.length);
  for (const failure of error.errors) {
    console.log(`  ${failure.name}: ${failure.message}`);
  }
}

console.log(validateSignupForm({ username: "ada", age: 36, email: "ada@example.com" }));

// ---- OUTPUT ----
// name        : AggregateError
// message     : signup form is invalid
// failure count: 3
//   TypeError: username must be a string
//   RangeError: age must be between 0 and 130
//   Error: email must contain @
// form accepted

// ---- ANSWER ----
// new AggregateError(errors, message) takes the error list first, and it lets
// you report every validation failure in one throw instead of one at a time.
