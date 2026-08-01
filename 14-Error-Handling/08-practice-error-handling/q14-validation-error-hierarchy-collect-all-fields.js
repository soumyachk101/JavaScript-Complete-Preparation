/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you extend the FieldError hierarchy to report EVERY invalid field at
// once, instead of stopping at the first one?

// ---- EXPLANATION ----
// A single FieldError can only describe one field, so a validator that wants
// to report several problems at once needs a container - a `FormValidationError`
// that holds an array of individual FieldError instances.
// The validator runs every rule without throwing early, collecting a
// FieldError for each failure, and only throws the container error once, at
// the very end, if the list is not empty.
// The trap: forgetting the "only throw if the list is not empty" check would
// throw a FormValidationError even for a perfectly valid form.

// ---- CODE ----
class FieldError extends Error {
  constructor(message, fieldName) {
    super(message);
    this.name = "FieldError";
    this.fieldName = fieldName;
  }
}

class FormValidationError extends Error {
  constructor(fieldErrors) {
    super(`form has ${fieldErrors.length} invalid field(s)`);
    this.name = "FormValidationError";
    this.fieldErrors = fieldErrors;
  }
}

function validateSignupForm(form) {
  const fieldErrors = [];

  if (!form.username || form.username.trim().length === 0) {
    fieldErrors.push(new FieldError("username is required", "username"));
  }
  if (!form.password || form.password.length < 8) {
    fieldErrors.push(new FieldError("password must be at least 8 characters", "password"));
  }
  if (!form.email || !form.email.includes("@")) {
    fieldErrors.push(new FieldError("email must contain an @ sign", "email"));
  }

  if (fieldErrors.length > 0) {
    throw new FormValidationError(fieldErrors);
  }
  return "form is valid";
}

try {
  validateSignupForm({ username: "", password: "short", email: "not-an-email" });
} catch (error) {
  console.log("top-level message:", error.message);
  for (const fieldError of error.fieldErrors) {
    console.log(`  - ${fieldError.fieldName}: ${fieldError.message}`);
  }
}

console.log(validateSignupForm({ username: "amy", password: "correcthorsebattery", email: "amy@example.com" }));

// ---- OUTPUT ----
// top-level message: form has 3 invalid field(s)
//   - username: username is required
//   - password: password must be at least 8 characters
//   - email: email must contain an @ sign
// form is valid

// ---- ANSWER ----
// Collect a FieldError per broken rule without throwing, then throw one
// FormValidationError holding the whole list only if it is not empty.
