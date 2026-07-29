/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q10
   ============================================================= */

// ---- QUESTION ----
// How do nested try blocks behave when the inner one handles its own error?

// ---- EXPLANATION ----
// A try block can contain another try block. An error is handled by the
// closest enclosing catch that can see it.
// If the inner catch handles the error and does not rethrow, the outer try
// never learns about it and keeps running from the next statement.
// Nesting is useful when one small step has a sensible local fallback while
// the rest of the operation still needs a broader safety net.

// ---- CODE ----
const rawInputs = ['{"port":8080}', "not json at all"];

try {
  console.log("outer try started");

  for (const rawInput of rawInputs) {
    try {
      const parsedInput = JSON.parse(rawInput);
      console.log("  inner try parsed port:", parsedInput.port);
    } catch (innerError) {
      console.log("  inner catch handled:", innerError.name, "- using default port");
    }
  }

  console.log("outer try is still running, the inner errors never reached it");
  throw new Error("failure at the outer level");
} catch (outerError) {
  console.log("outer catch handled:", outerError.message);
}

// ---- OUTPUT ----
// outer try started
//   inner try parsed port: 8080
//   inner catch handled: SyntaxError - using default port
// outer try is still running, the inner errors never reached it
// outer catch handled: failure at the outer level

// ---- ANSWER ----
// The nearest catch wins; an inner catch that does not rethrow keeps the
// outer try completely unaware that anything went wrong.
