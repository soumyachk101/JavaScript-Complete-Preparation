/* =============================================================
   14-Error-Handling / 05-custom-errors / Q19
   ============================================================= */

// ---- QUESTION ----
// When a call site can fail with several DIFFERENT custom error types, each
// needing its own response, how do you dispatch to the right handling for
// each one?

// ---- EXPLANATION ----
// Chain `instanceof` checks from most specific to most general, exactly like
// an if/else-if ladder, and end with a final `else` (or rethrow) for anything
// that matches none of them.
// Order matters whenever one custom error extends another: checking the
// parent class first would also match every child, so the more specific
// subclass must be checked before its parent.
// The trap: checking `AppError` before `ValidationError` (its subclass) means
// the `ValidationError` branch would never run - always check leaves first.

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
class NotFoundError extends AppError {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
  }
}

function handleRequest(action) {
  try {
    action();
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log("400 Bad Request:", error.message);
    } else if (error instanceof NotFoundError) {
      console.log("404 Not Found:", error.message);
    } else if (error instanceof AppError) {
      console.log("500 App Error:", error.message);
    } else {
      console.log("500 Unknown Error:", error.message);
    }
  }
}

handleRequest(() => { throw new ValidationError("email is invalid"); });
handleRequest(() => { throw new NotFoundError("user 42 does not exist"); });
handleRequest(() => { throw new AppError("unexpected internal failure"); });
handleRequest(() => { throw new Error("plain error, not part of the hierarchy"); });

// ---- OUTPUT ----
// 400 Bad Request: email is invalid
// 404 Not Found: user 42 does not exist
// 500 App Error: unexpected internal failure
// 500 Unknown Error: plain error, not part of the hierarchy

// ---- ANSWER ----
// Chain instanceof checks from most specific subclass to most general parent,
// so a subclass never gets accidentally handled by its parent's branch.
