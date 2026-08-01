/* =============================================================
   14-Error-Handling / 05-custom-errors / Q10
   ============================================================= */

// ---- QUESTION ----
// What does a three-level hierarchy look like - AppError -> ValidationError ->
// FieldError - and what does each level contribute?

// ---- EXPLANATION ----
// Every level adds exactly one idea: AppError adds a code, ValidationError adds
// the name of the form being validated, FieldError adds the offending field.
// Each constructor calls super() with what the level above needs, so the leaf
// object ends up holding the union of all three levels' fields.
// The trap: do not add a level per error message. Add a level only when a catch
// block somewhere genuinely wants to handle that whole group at once.

// ---- CODE ----
class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "AppError";
    this.code = code;
  }
}

class ValidationError extends AppError {
  constructor(message, formName) {
    super(message, "VALIDATION_FAILED");
    this.name = "ValidationError";
    this.formName = formName;
  }
}

class FieldError extends ValidationError {
  constructor(message, formName, fieldName) {
    super(message, formName);
    this.name = "FieldError";
    this.fieldName = fieldName;
  }
}

const fieldError = new FieldError("postcode is not valid", "checkout", "postcode");

console.log("name      :", fieldError.name);
console.log("message   :", fieldError.message);
console.log("code      :", fieldError.code);
console.log("formName  :", fieldError.formName);
console.log("fieldName :", fieldError.fieldName);
console.log("--- prototype chain checks ---");
console.log("is FieldError     :", fieldError instanceof FieldError);
console.log("is ValidationError:", fieldError instanceof ValidationError);
console.log("is AppError       :", fieldError instanceof AppError);
console.log("is Error          :", fieldError instanceof Error);

const chainNames = [];
let currentPrototype = Object.getPrototypeOf(fieldError);
while (currentPrototype && currentPrototype.constructor.name !== "Object") {
  chainNames.push(currentPrototype.constructor.name);
  currentPrototype = Object.getPrototypeOf(currentPrototype);
}
console.log("chain     :", chainNames.join(" -> "));

// ---- OUTPUT ----
// name      : FieldError
// message   : postcode is not valid
// code      : VALIDATION_FAILED
// formName  : checkout
// fieldName : postcode
// --- prototype chain checks ---
// is FieldError     : true
// is ValidationError: true
// is AppError       : true
// is Error          : true
// chain     : FieldError -> ValidationError -> AppError -> Error

// ---- ANSWER ----
// Each level adds one field and passes the rest up via super(), so the leaf
// error carries every ancestor's data and matches every ancestor's instanceof.
