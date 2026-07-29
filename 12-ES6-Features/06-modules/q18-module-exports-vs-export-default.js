/* =============================================================
   12-ES6-Features / 06-modules / Q18
   ============================================================= */

// ---- QUESTION ----
// How does module.exports line up with export default when the two systems meet?

// ---- EXPLANATION ----
// CommonJS has one slot, module.exports, and named exports are just properties
// on it. ESM has a real default slot plus separate named slots.
// When Node imports a CommonJS file from ESM, it puts the whole module.exports
// object into "default" and tries to detect the property names as extra named
// exports.
// Trap: that detection is static guesswork, so exports added dynamically are
// reachable only through the default object.

// ---- CODE ----
const legacyMath = require("./legacy-math.cjs");
console.log("CommonJS view ->", Object.keys(legacyMath).sort().join(", "));

(async function main() {
  const asEsm = await import("./legacy-math.cjs");

  console.log("ESM view of the same file ->", Object.keys(asEsm).sort().join(", "));
  console.log("default is the whole module.exports ->", asEsm.default === legacyMath);
  console.log("via default ->", asEsm.default.subtractNumbers(10, 3));
  console.log("shorthand property was detected ->", typeof asEsm.subtractNumbers);
  console.log("but a key: value property was not ->", asEsm.moduleSystem);
  console.log("it is still there on default ->", asEsm.default.moduleSystem);

  // A real ESM module keeps default and named exports in separate slots.
  const greeterModule = await import("./greeter.mjs");
  console.log("greeter keys ->", Object.keys(greeterModule).sort().join(", "));
  console.log("greeter default is a", typeof greeterModule.default);
})();

// ---- OUTPUT ----
// CommonJS view -> getCallCount, moduleSystem, subtractNumbers
// ESM view of the same file -> default, getCallCount, subtractNumbers
// default is the whole module.exports -> true
// via default -> 7
// shorthand property was detected -> function
// but a key: value property was not -> undefined
// it is still there on default -> CommonJS
// greeter keys -> default, defaultGreetingLanguage
// greeter default is a function

// ---- ANSWER ----
// CommonJS has a single module.exports slot; imported from ESM it becomes the
// "default" export, with named exports detected from its properties.
