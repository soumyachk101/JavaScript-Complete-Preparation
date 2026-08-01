/* =============================================================
   14-Error-Handling / 05-custom-errors / Q17
   ============================================================= */

// ---- QUESTION ----
// If each layer wraps the error below it with its own `{ cause }`, how do you
// walk the whole chain from the top-level error down to the original root
// cause?

// ---- EXPLANATION ----
// Nothing stops `cause` from itself being an error that has its own `cause` -
// wrapping at every layer builds a linked list of errors, newest first.
// Walking it is a simple loop: start at the top error, log it, move to
// `error.cause`, repeat until `cause` is undefined (the original, unwrapped
// failure).
// The trap: printing only the top-level message hides every layer below it -
// walking the chain is what actually explains WHY the top-level error
// happened, not just THAT it happened.

// ---- CODE ----
function queryDatabase() {
  throw new Error("connection refused on port 5432");
}

function loadUserProfile() {
  try {
    queryDatabase();
  } catch (dbError) {
    throw new Error("could not load user profile", { cause: dbError });
  }
}

function renderDashboard() {
  try {
    loadUserProfile();
  } catch (profileError) {
    throw new Error("dashboard failed to render", { cause: profileError });
  }
}

try {
  renderDashboard();
} catch (topError) {
  let currentError = topError;
  let depth = 0;
  while (currentError) {
    console.log(`${"  ".repeat(depth)}[${depth}] ${currentError.message}`);
    currentError = currentError.cause;
    depth += 1;
  }
}

// ---- OUTPUT ----
// [0] dashboard failed to render
//   [1] could not load user profile
//     [2] connection refused on port 5432

// ---- ANSWER ----
// Follow `error.cause` in a loop until it is undefined to print the full
// chain from the top-level error down to the original root cause.
