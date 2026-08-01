/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q11
   ============================================================= */

// ---- QUESTION ----
// A middle layer of your code wants to log an error for diagnostics but is not
// the right place to actually handle it - what should it do?

// ---- EXPLANATION ----
// Catch the error, log whatever context this layer knows about, and then
// `throw error` again with the very same object so the caller above still
// receives full, unmodified information.
// This is different from swallowing the error (logging and NOT rethrowing),
// which would let the caller believe everything succeeded.
// The trap: rethrowing a NEW error (`throw new Error(error.message)`) loses the
// original type and stack - always rethrow the object you caught.

// ---- CODE ----
class DatabaseConnectionError extends Error {
  constructor(message) {
    super(message);
    this.name = "DatabaseConnectionError";
  }
}

function connectToDatabase() {
  throw new DatabaseConnectionError("could not reach db-host-1");
}

function repositoryLayer() {
  try {
    connectToDatabase();
  } catch (error) {
    console.log(`[repositoryLayer] logging before rethrow: ${error.name} - ${error.message}`);
    throw error; // same object, full type preserved
  }
}

try {
  repositoryLayer();
} catch (error) {
  console.log("top-level caught:", error.name);
  console.log("still the original type?", error instanceof DatabaseConnectionError);
}

// ---- OUTPUT ----
// [repositoryLayer] logging before rethrow: DatabaseConnectionError - could not reach db-host-1
// top-level caught: DatabaseConnectionError
// still the original type? true

// ---- ANSWER ----
// Log what this layer knows, then `throw error` (the same object) so the
// caller above still gets the original type, message and stack.
