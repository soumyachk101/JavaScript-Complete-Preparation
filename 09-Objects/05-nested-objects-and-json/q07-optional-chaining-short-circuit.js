/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q07
   ============================================================= */

// ---- QUESTION ----
// What exactly gets skipped when optional chaining short-circuits?

// ---- EXPLANATION ----
// When the left side of ?. is null or undefined, the ENTIRE rest of the chain
// is abandoned — later property reads, index reads and calls never run.
// That means side effects further right, such as an argument function, are
// never evaluated either.
// Real-world use: safely skipping work when data has not loaded yet.
// The common trap: short-circuiting stops only within that one chain. Wrapping
// it in parentheses ends the chain, so (obj?.a).b throws again.

// ---- CODE ----
let argumentWasEvaluated = false;
function trackArgument() {
  argumentWasEvaluated = true;
  return "tracked";
}

const emptyConfig = {};
console.log("whole chain skipped =", emptyConfig.logger?.write(trackArgument()));
console.log("was the argument evaluated?", argumentWasEvaluated);

const liveConfig = { logger: { write: (label) => "wrote " + label } };
console.log("chain runs fully =", liveConfig.logger?.write(trackArgument()));
console.log("was the argument evaluated?", argumentWasEvaluated);

try {
  console.log((emptyConfig.logger?.write).name);
} catch (parenError) {
  console.log("parentheses end the chain ->", parenError.message);
}

// ---- OUTPUT ----
// whole chain skipped = undefined
// was the argument evaluated? false
// chain runs fully = wrote tracked
// was the argument evaluated? true
// parentheses end the chain -> Cannot read properties of undefined (reading 'name')

// ---- ANSWER ----
// Everything to the right in the same chain is skipped, including arguments and
// calls; parentheses close the chain, so the guard stops applying after them.
