/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q10
   ============================================================= */

// ---- QUESTION ----
// What does the "= {}" at the end of a destructured parameter actually do?

// ---- EXPLANATION ----
// It is a default for the whole parameter: if the caller passes nothing (or
// undefined), the function destructures an empty object instead of crashing.
// Combined with per-key defaults it makes every argument optional.
// Common trap: "= {}" only covers undefined. Passing null still throws, because
// null is a real value and defaults never replace it.

// ---- CODE ----
function createServer({ host = "localhost", port = 3000, secure = false } = {}) {
  const scheme = secure ? "https" : "http";
  return scheme + "://" + host + ":" + port;
}

console.log("no argument      ->", createServer());
console.log("partial argument ->", createServer({ port: 8080 }));
console.log("full argument    ->", createServer({ host: "api.internal", port: 443, secure: true }));

// null is not undefined, so the parameter default does not rescue it.
try {
  console.log(createServer(null));
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// no argument      -> http://localhost:3000
// partial argument -> http://localhost:8080
// full argument    -> https://api.internal:443
// caught: Cannot read properties of null (reading 'host')

// ---- ANSWER ----
// It supplies an empty object when the argument is missing so the function can
// run with all defaults; null bypasses it and still throws.
