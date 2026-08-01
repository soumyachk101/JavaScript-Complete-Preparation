/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you create your own error type by extending the built-in Error
// class?

// ---- EXPLANATION ----
// extends Error inherits the message, stack trace, and toString behaviour
// every built-in error already has.
// Calling super(message) in the constructor is what actually sets up
// error.message and error.stack correctly -> skipping it leaves both blank.
// Setting this.name in the constructor makes error.name (and the default
// printed form) show the custom type instead of the generic "Error".

// ---- CODE ----
class ValidationError extends Error {
  constructor(message, fieldName) {
    super(message);
    this.name = "ValidationError";
    this.fieldName = fieldName;
  }
}

try {
  throw new ValidationError("age must be positive", "age");
} catch (error) {
  console.log("caught instance of Error:", error instanceof Error);
  console.log("caught instance of ValidationError:", error instanceof ValidationError);
  console.log("name:", error.name);
  console.log("message:", error.message);
  console.log("extra field:", error.fieldName);
  console.log("has a stack trace:", typeof error.stack === "string");
}

// ---- OUTPUT ----
// caught instance of Error: true
// caught instance of ValidationError: true
// name: ValidationError
// message: age must be positive
// extra field: age
// has a stack trace: true

// ---- ANSWER ----
// Extending Error and calling super(message) gives a custom error class a
// real message and stack trace while still adding its own extra fields.
