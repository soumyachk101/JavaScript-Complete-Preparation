/* =============================================================
   12-ES6-Features / 06-modules / Q20
   ============================================================= */

// ---- QUESTION ----
// How does Node decide whether a file is an ES module or CommonJS, and which should you write?

// ---- EXPLANATION ----
// The extension wins: .mjs is always ESM, .cjs is always CommonJS. A plain .js
// file follows the nearest package.json - "type": "module" makes it ESM,
// anything else leaves it CommonJS.
// Write ESM for new code: it is the language standard, browsers run it, and
// tooling can analyse it. Keep .cjs only for legacy files.
// Trap: mixing them in one project is where the pain lives - a CommonJS file
// cannot use static import, which is why these lessons use dynamic import().

// ---- CODE ----
const path = require("node:path");

function guessModuleSystem(fileName, packageTypeField) {
  const extension = path.extname(fileName);
  if (extension === ".mjs") return "ESM (extension wins)";
  if (extension === ".cjs") return "CommonJS (extension wins)";
  return packageTypeField === "module"
    ? "ESM (package.json type: module)"
    : "CommonJS (default for .js)";
}

console.log("app.mjs ->", guessModuleSystem("app.mjs", "commonjs"));
console.log("app.cjs ->", guessModuleSystem("app.cjs", "module"));
console.log("app.js with no type ->", guessModuleSystem("app.js", undefined));
console.log("app.js with type module ->", guessModuleSystem("app.js", "module"));

console.log("this file is CommonJS ->", typeof require === "function");

(async function main() {
  const esmHelper = await import("./math-utils.mjs");
  const commonJsHelper = require("./legacy-math.cjs");
  console.log("a CommonJS script can still reach ESM ->", esmHelper.addNumbers(20, 22));
  console.log("and its own kind ->", commonJsHelper.subtractNumbers(50, 8));
})();

// ---- OUTPUT ----
// app.mjs -> ESM (extension wins)
// app.cjs -> CommonJS (extension wins)
// app.js with no type -> CommonJS (default for .js)
// app.js with type module -> ESM (package.json type: module)
// this file is CommonJS -> true
// a CommonJS script can still reach ESM -> 42
// and its own kind -> 42

// ---- ANSWER ----
// .mjs is ESM, .cjs is CommonJS, and .js follows package.json "type"; prefer ESM
// for new code and reach ESM from a CommonJS file with dynamic import().
