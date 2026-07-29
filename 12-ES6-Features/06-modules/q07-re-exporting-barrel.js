/* =============================================================
   12-ES6-Features / 06-modules / Q07
   ============================================================= */

// ---- QUESTION ----
// How does re-exporting let one file act as the public entry point of a folder?

// ---- EXPLANATION ----
// "export { circleArea } from './circle.mjs'" forwards another module's export
// without importing it into the local scope; "export * from './x.mjs'" forwards
// all of its named exports at once.
// Such a file is called a barrel: consumers import from one stable path while
// the folder is free to reorganise its internals.
// Trap: "export *" skips the default export, and a barrel that pulls in the
// whole folder forces every one of those modules to be loaded and run.

// ---- CODE ----
// shapes-barrel.mjs contains:
//   export { circleArea } from "./circle.mjs";
//   export { squareArea as areaOfSquare } from "./square.mjs";
//   export * from "./math-utils.mjs";

(async function main() {
  const shapes = await import("./shapes-barrel.mjs");

  console.log("barrel exports ->", Object.keys(shapes).join(", "));
  console.log("circleArea(2) ->", shapes.circleArea(2));
  console.log("areaOfSquare(5) ->", shapes.areaOfSquare(5));
  console.log("addNumbers came along too ->", shapes.addNumbers(1, 2));

  // The original modules are still importable directly.
  const { squareArea } = await import("./square.mjs");
  console.log("direct squareArea(5) ->", squareArea(5));
})();

// ---- OUTPUT ----
// barrel exports -> PI_APPROX, addNumbers, areaOfSquare, circleArea, multiplyNumbers
// circleArea(2) -> 12.57
// areaOfSquare(5) -> 25
// addNumbers came along too -> 3
// direct squareArea(5) -> 25

// ---- ANSWER ----
// Re-exports forward other modules' names through one barrel file, giving a
// stable import path - but "export *" leaves defaults behind and loads everything.
