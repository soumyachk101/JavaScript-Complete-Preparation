/* =============================================================
   14-Error-Handling / 01-error-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// What is error.stack and what is actually stored in it?

// ---- EXPLANATION ----
// error.stack is a single string, not an array. Its first line is "Name:
// message" and every line after that is one call frame with a file path and a
// line number. Because those paths belong to the machine that ran the code,
// printing a whole stack makes output impossible to compare. Here we print only
// the safe parts: the type, the first line and how many frames were captured.

// ---- CODE ----
function readSettings() {
  return new Error("settings key missing");
}

function bootstrap() {
  return readSettings();
}

const capturedError = bootstrap();
const stackLines = capturedError.stack.split("\n");

console.log("stack type      :", typeof capturedError.stack);
console.log("is it an array? ", Array.isArray(capturedError.stack));
console.log("first line      :", stackLines[0]);
console.log("more than one frame?", stackLines.length > 1);
console.log("frame lines start with 'at'?", stackLines[1].trim().startsWith("at"));

// ---- OUTPUT ----
// stack type      : string
// is it an array?  false
// first line      : Error: settings key missing
// more than one frame? true
// frame lines start with 'at'? true

// ---- ANSWER ----
// error.stack is one string whose first line is "Name: message" and whose
// remaining lines are call frames with machine-specific file paths.
