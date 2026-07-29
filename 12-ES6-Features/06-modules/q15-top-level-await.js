/* =============================================================
   12-ES6-Features / 06-modules / Q15
   ============================================================= */

// ---- QUESTION ----
// What is top-level await and why is it allowed only inside modules?

// ---- EXPLANATION ----
// A module body may use await outside any async function, so a module can wait
// for configuration or a database handle before it finishes exporting.
// It works because module evaluation is already asynchronous: a module that
// awaits simply makes everyone importing it wait too.
// Trap: it delays every importer, so a slow top-level await at the bottom of a
// dependency chain stalls the whole app start-up. Scripts cannot use it at all.

// ---- CODE ----
// config-loader.mjs runs: const loadedSettings = await Promise.resolve({...});

(async function main() {
  console.log("about to import a module that awaits at the top level");

  const configModule = await import("./config-loader.mjs");

  console.log("settings.theme ->", configModule.default.theme);
  console.log("settings.pageSize ->", configModule.default.pageSize);
  console.log("settingsSource ->", configModule.settingsSource);

  // A plain script cannot do this - await outside async is a SyntaxError here.
  try {
    new Function("await Promise.resolve(1)");
  } catch (error) {
    console.log("await in a plain function ->", error.constructor.name);
  }
})();

// ---- OUTPUT ----
// about to import a module that awaits at the top level
// [config-loader] top-level await finished
// settings.theme -> dark
// settings.pageSize -> 25
// settingsSource -> top-level await
// await in a plain function -> SyntaxError

// ---- ANSWER ----
// Top-level await lets a module body await before exporting, because modules
// evaluate asynchronously - but it delays everyone who imports that module.
