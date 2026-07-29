/* =============================================================
   12-ES6-Features / 06-modules / Q08
   ============================================================= */

// ---- QUESTION ----
// How many times does a module's top-level code run if several files import it?

// ---- EXPLANATION ----
// Exactly once per process. The first import evaluates the module body and
// caches the resulting namespace; every later import of the same resolved path
// hands back that same cached object.
// This is what makes a module a natural place for shared state such as a config
// object or a connection pool.
// Trap: caching is per resolved path, so the same file reached through two
// different paths (or a query string) is evaluated twice.

// ---- CODE ----
// side-effect-logger.mjs logs one line from its module body.

(async function main() {
  console.log("before the first import");
  const firstLoad = await import("./side-effect-logger.mjs");
  console.log("after the first import ->", firstLoad.moduleLabel);

  const secondLoad = await import("./side-effect-logger.mjs");
  console.log("after the second import ->", secondLoad.moduleLabel);

  console.log("same namespace object? ->", firstLoad === secondLoad);

  const thirdLoad = await import("./side-effect-logger.mjs?cacheBuster=1");
  console.log("same object for a different URL? ->", firstLoad === thirdLoad);
})();

// ---- OUTPUT ----
// before the first import
// [side-effect-logger] module body is running now
// after the first import -> side-effect-logger
// after the second import -> side-effect-logger
// same namespace object? -> true
// [side-effect-logger] module body is running now
// same object for a different URL? -> false

// ---- ANSWER ----
// A module body runs once per resolved path and the namespace is cached, so
// repeated imports are free - but a different URL means a second evaluation.
