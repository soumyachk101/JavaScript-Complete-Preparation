/* =============================================================
   12-ES6-Features / 06-modules / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you load a module only when it is actually needed?

// ---- EXPLANATION ----
// Put import() inside an if, a branch or an event handler. The module is fetched
// and evaluated the first time that line runs, and never at all if it does not.
// This is how bundlers do code splitting: a heavy chart library or an admin
// screen stays out of the first download until the user asks for it.
// Trap: the specifier can be built at run time, but a fully dynamic string
// defeats static analysis, so bundlers can no longer see what to split out.

// ---- CODE ----
async function computeArea(shapeName, sizeValue) {
  if (shapeName === "circle") {
    const { circleArea } = await import("./circle.mjs");
    return circleArea(sizeValue);
  }
  const { squareArea } = await import("./square.mjs");
  return squareArea(sizeValue);
}

(async function main() {
  console.log("circle of radius 3 ->", await computeArea("circle", 3));
  console.log("square of side 3 ->", await computeArea("square", 3));

  // The side-effect module is never loaded because the branch is not taken.
  const shouldLoadLogger = false;
  if (shouldLoadLogger) {
    await import("./side-effect-logger.mjs");
  }
  console.log("logger module was skipped entirely");

  // A specifier built at run time still works.
  const moduleName = "square";
  const built = await import("./" + moduleName + ".mjs");
  console.log("built specifier ->", built.squareArea(4));
})();

// ---- OUTPUT ----
// circle of radius 3 -> 28.27
// square of side 3 -> 9
// logger module was skipped entirely
// built specifier -> 16

// ---- ANSWER ----
// Call import() inside the branch that needs it - the module loads on first use
// and is skipped completely when that code path never runs.
