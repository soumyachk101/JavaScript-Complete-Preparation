/* =============================================================
   14-Error-Handling / 05-custom-errors / Q20
   ============================================================= */

// ---- QUESTION ----
// Instead of `instanceof`, could you just compare `error.name` to a string to
// decide how to handle it - and where does that break down?

// ---- EXPLANATION ----
// `error.name` is just a string you set yourself in the constructor, so
// comparing it works fine for exact matches: `error.name === "NotFoundError"`
// correctly identifies that one class.
// It breaks down for the hierarchy relationship `instanceof` gives you for
// free: a `FieldError` has `name === "FieldError"`, NOT `"ValidationError"`,
// so `error.name === "ValidationError"` misses every FieldError even though a
// FieldError IS a ValidationError.
// The trap: string comparison also has no protection against typos - a
// misspelled `"NotFoundEror"` fails silently by simply never matching,
// instead of a tool flagging the mismatch.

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

const fieldError = new FieldError("postcode is invalid", "postcode");

console.log("error.name              :", fieldError.name);
console.log("name === 'ValidationError' ?", fieldError.name === "ValidationError");
console.log("instanceof ValidationError?", fieldError instanceof ValidationError);

console.log("--- correct way to group by hierarchy: instanceof ---");
if (fieldError instanceof ValidationError) {
  console.log("correctly recognised as part of the ValidationError family");
}

console.log("--- name comparison only matches the exact leaf class ---");
if (fieldError.name === "FieldError") {
  console.log("name comparison works for an exact class match");
}

// ---- OUTPUT ----
// error.name              : FieldError
// name === 'ValidationError' ? false
// instanceof ValidationError? true
// --- correct way to group by hierarchy: instanceof ---
// correctly recognised as part of the ValidationError family
// --- name comparison only matches the exact leaf class ---
// name comparison works for an exact class match

// ---- ANSWER ----
// error.name only matches its own exact class string; use instanceof when you
// need to match an entire hierarchy of related error types.
