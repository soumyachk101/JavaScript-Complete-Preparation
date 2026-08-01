/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you use a small AppError -> ValidationError -> FieldError hierarchy
// end to end inside a real form validator, from throwing to catching?

// ---- EXPLANATION ----
// The validator throws a `FieldError` for the FIRST rule that fails, carrying
// which field broke the rule. The call site catches broadly, then narrows
// with `instanceof FieldError` to show a field-specific message, falling back
// to a generic message for anything else.
// This is the hierarchy from the custom-errors folder actually being used,
// rather than just demonstrated in isolation - the whole point of building a
// hierarchy is to catch it meaningfully later.
// The trap: throwing on the FIRST bad field only tells the user about one
// problem at a time - fine for this simple validator, but see the
// collect-all-fields version for a friendlier alternative.

// ---- CODE ----
class AppError extends Error {
  constructor(message) {
    super(message);
    this.name = "AppError";
  }
}
class ValidationError extends AppError {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}
class FieldError extends ValidationError {
  constructor(message, fieldName) {
    super(message);
    this.name = "FieldError";
    this.fieldName = fieldName;
  }
}

function validateSignupForm(form) {
  if (!form.username || form.username.trim().length === 0) {
    throw new FieldError("username is required", "username");
  }
  if (!form.password || form.password.length < 8) {
    throw new FieldError("password must be at least 8 characters", "password");
  }
  return "form is valid";
}

function handleSubmit(form) {
  try {
    return validateSignupForm(form);
  } catch (error) {
    if (error instanceof FieldError) {
      return `field '${error.fieldName}' is invalid: ${error.message}`;
    }
    if (error instanceof AppError) {
      return `form rejected: ${error.message}`;
    }
    throw error; // a genuinely unexpected error, not this function's job
  }
}

console.log(handleSubmit({ username: "amy", password: "correcthorsebattery" }));
console.log(handleSubmit({ username: "", password: "correcthorsebattery" }));
console.log(handleSubmit({ username: "ben", password: "short" }));

// ---- OUTPUT ----
// form is valid
// field 'username' is invalid: username is required
// field 'password' is invalid: password must be at least 8 characters

// ---- ANSWER ----
// Throw the most specific class (FieldError) and catch broadly, narrowing
// with instanceof to give a field-specific message where you can.
