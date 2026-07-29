/* =============================================================
   12-ES6-Features / 06-modules / Q19
   ============================================================= */

// ---- QUESTION ----
// What replaces __dirname and __filename inside an ES module?

// ---- EXPLANATION ----
// __dirname, __filename, require and module do not exist in an ES module.
// Instead every module gets import.meta, and Node fills in import.meta.url with
// the module's own file:// URL.
// A URL was chosen instead of a path because modules must work in browsers too,
// where there are no file system paths at all.
// Trap: import.meta.url is a URL string, so it needs fileURLToPath() before any
// node:path or node:fs call - passing it straight in breaks on spaces.

// ---- CODE ----
const path = require("node:path");

console.log("script __filename ->", path.basename(__filename));
console.log("script __dirname ->", path.basename(__dirname));

(async function main() {
  const metaInfo = await import("./meta-info.mjs");

  console.log("module file name ->", metaInfo.thisFileName);
  console.log("module folder name ->", metaInfo.thisFolderName);
  console.log("import.meta.url is a file URL ->", metaInfo.urlStartsWithFileProtocol);

  // The module equivalents, written out:
  //   const thisFilePath = fileURLToPath(import.meta.url);
  //   const thisFolder = path.dirname(thisFilePath);
})();

// ---- OUTPUT ----
// script __filename -> q19-import-meta-vs-dirname.js
// script __dirname -> 06-modules
// module file name -> meta-info.mjs
// module folder name -> 06-modules
// import.meta.url is a file URL -> true

// ---- ANSWER ----
// Modules have no __dirname or __filename; use import.meta.url and convert it
// with fileURLToPath() when you need a real file system path.
