/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the basic shape of try/catch, and what happens to the rest of the
// try block once something throws?

// ---- EXPLANATION ----
// try holds the code that might fail, catch holds the recovery code.
// The moment a statement inside try throws, the remaining lines of that try
// block are skipped and control jumps straight into catch.
// After the catch block finishes, the program simply carries on.
// The trap: people expect the try block to resume after the failing line.

// ---- CODE ----
function parseConfiguration(rawText) {
  return JSON.parse(rawText);
}

try {
  const goodConfiguration = parseConfiguration('{"mode":"dark"}');
  console.log("parsed mode:", goodConfiguration.mode);

  const brokenConfiguration = parseConfiguration("{mode:dark}");
  console.log("this line is never reached:", brokenConfiguration);
} catch (error) {
  console.log("caught error name:", error.name);
  console.log("is it a real Error object?", error instanceof Error);
}

console.log("the program continues normally after try/catch");

// ---- OUTPUT ----
// parsed mode: dark
// caught error name: SyntaxError
// is it a real Error object? true
// the program continues normally after try/catch

// ---- ANSWER ----
// try/catch runs the risky code and jumps to catch on the first throw,
// skipping the rest of the try block but not stopping the program.
