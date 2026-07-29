/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q14
   ============================================================= */

// ---- QUESTION ----
// Can try/catch catch a syntax error?

// ---- EXPLANATION ----
// A syntax error in the file you are running is found while the file is
// being parsed, before a single line executes, so no try/catch can catch it.
// A syntax error inside text that is parsed at runtime is a different story:
// JSON.parse and eval throw a normal SyntaxError object you can catch.
// The trap: assuming a try/catch somewhere in the file protects you from a
// typo elsewhere in that same file. It does not - the file never starts.

// ---- CODE ----
try {
  JSON.parse("{ broken json ");
} catch (error) {
  console.log("JSON text parsed at runtime:", error.name);
  console.log("  is it a SyntaxError?", error instanceof SyntaxError);
}

try {
  eval("function brokenFunction( {");
} catch (error) {
  console.log("source text parsed at runtime:", error.constructor.name);
}

try {
  new Function("return (");
} catch (error) {
  console.log("new Function body parsed at runtime:", error.name);
}

console.log("a typo in this file itself would stop it before line 1 ever ran,");
console.log("so no try/catch in the file could ever see it");

// ---- OUTPUT ----
// JSON text parsed at runtime: SyntaxError
//   is it a SyntaxError? true
// source text parsed at runtime: SyntaxError
// new Function body parsed at runtime: SyntaxError
// a typo in this file itself would stop it before line 1 ever ran,
// so no try/catch in the file could ever see it

// ---- ANSWER ----
// try/catch cannot catch a syntax error in its own file, because parsing
// happens first; it only catches SyntaxErrors from text parsed at runtime.
