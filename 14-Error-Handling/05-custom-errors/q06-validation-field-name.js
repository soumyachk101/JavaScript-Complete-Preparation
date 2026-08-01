/* =============================================================
   14-Error-Handling / 05-custom-errors / Q06
   ============================================================= */

// ---- QUESTION ----
// How does carrying a fieldName on a validation error let a form highlight the
// exact input that failed?

// ---- EXPLANATION ----
// A validation failure has two audiences: a human who reads the message and the
// UI that must mark one input red. The message serves the first, a fieldName
// property serves the second.
// Storing fieldName (plus the rejected value) means the caller never has to
// guess which input broke by reading the sentence.
// The trap: keep the raw value out of logs when it can be a password or token -
// carry the field name, not always the value.

// ---- CODE ----
class ValidationError extends Error {
  constructor(message, fieldName, rejectedValue) {
    super(message);
    this.name = "ValidationError";
    this.fieldName = fieldName;
    this.rejectedValue = rejectedValue;
  }
}

function validateSignupForm(formValues) {
  if (!formValues.email.includes("@")) {
    throw new ValidationError("email must contain @", "email", formValues.email);
  }
  if (formValues.age < 18) {
    throw new ValidationError("must be 18 or older", "age", formValues.age);
  }
  return true;
}

const submissions = [
  { email: "ada@example.com", age: 30 },
  { email: "not-an-email", age: 30 },
  { email: "teen@example.com", age: 15 },
];

for (const submission of submissions) {
  try {
    validateSignupForm(submission);
    console.log("accepted:", submission.email);
  } catch (error) {
    console.log(
      "rejected field:", error.fieldName,
      "| value:", JSON.stringify(error.rejectedValue),
      "| reason:", error.message
    );
  }
}

// ---- OUTPUT ----
// accepted: ada@example.com
// rejected field: email | value: "not-an-email" | reason: email must contain @
// rejected field: age | value: 15 | reason: must be 18 or older

// ---- ANSWER ----
// A fieldName property turns a validation error into something the UI can act
// on: highlight that one input, and show error.message next to it.
