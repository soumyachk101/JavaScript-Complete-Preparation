/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q16
   ============================================================= */

// ---- QUESTION ----
// At the top level of a classic script, why does var attach a property to
// globalThis while let does not?

// ---- EXPLANATION ----
// In a classic script the top-level var declarations become properties of the
// global object, which is globalThis in modern JavaScript.
// Top-level let and const instead live in a separate global lexical scope: the
// names resolve normally, but nothing is added to globalThis.
// That matters because every script on a page shares the same global object, so
// two files using var counter overwrite each other.
// Modules changed this entirely - in a CommonJS or ES module even a top-level
// var stays inside the module, as the last two lines show.
// The demo below runs a real script through indirect eval so the difference is
// visible without polluting anything permanently.

// ---- CODE ----
const runAsClassicScript = eval;

const report = runAsClassicScript(
  "var scriptLevelVar = 'declared with var';" +
  "let scriptLevelLet = 'declared with let';" +
  "({ varValue: scriptLevelVar, letValue: scriptLevelLet });"
);

console.log("inside the script both names resolve:", report.varValue, "|", report.letValue);
console.log("globalThis.scriptLevelVar:", globalThis.scriptLevelVar);
console.log("globalThis.scriptLevelLet:", globalThis.scriptLevelLet);
console.log("'scriptLevelVar' in globalThis:", "scriptLevelVar" in globalThis);
console.log("'scriptLevelLet' in globalThis:", "scriptLevelLet" in globalThis);

var moduleLevelVar = "module scoped, not global";
console.log("this file is a module, so its top-level var is local:", moduleLevelVar);
console.log("globalThis.moduleLevelVar:", globalThis.moduleLevelVar);

// ---- OUTPUT ----
// inside the script both names resolve: declared with var | declared with let
// globalThis.scriptLevelVar: declared with var
// globalThis.scriptLevelLet: undefined
// 'scriptLevelVar' in globalThis: true
// 'scriptLevelLet' in globalThis: false
// this file is a module, so its top-level var is local: module scoped, not global
// globalThis.moduleLevelVar: undefined

// ---- ANSWER ----
// Script-level var becomes a globalThis property and can be clobbered by other
// scripts, while let and const stay in a separate global lexical scope - and
// inside modules nothing at all leaks to globalThis.
