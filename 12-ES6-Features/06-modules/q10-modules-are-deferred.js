/* =============================================================
   12-ES6-Features / 06-modules / Q10
   ============================================================= */

// ---- QUESTION ----
// In what order do module bodies run, and what does "modules are deferred" mean?

// ---- EXPLANATION ----
// Imports are resolved and linked before any module body executes, then bodies
// run depth first: every dependency finishes before the module that needs it.
// In a browser a <script type="module"> is deferred by default - it waits for
// the HTML to be parsed instead of blocking it.
// Trap: the order comes from the import graph, not from where you wrote the
// import, so side effects in module bodies are hard to reason about.

// ---- CODE ----
// load-order-parent.mjs imports load-order-child.mjs; both log from their body.

(async function main() {
  console.log("1. script line before the import");

  const parentModule = await import("./load-order-parent.mjs");

  console.log("2. import finished, parentReady =", parentModule.parentReady);

  // Nothing after an await runs until the whole graph has been evaluated.
  const { childReady } = await import("./load-order-child.mjs");
  console.log("3. child was already loaded, childReady =", childReady);
})();

console.log("0. this line runs before the async work, because import() is async");

// ---- OUTPUT ----
// 1. script line before the import
// 0. this line runs before the async work, because import() is async
//   [child] body runs
//   [parent] body runs, childReady = true
// 2. import finished, parentReady = true
// 3. child was already loaded, childReady = true

// ---- ANSWER ----
// Dependencies are linked first and their bodies run before the importer's,
// and in browsers module scripts are deferred until the HTML is parsed.
