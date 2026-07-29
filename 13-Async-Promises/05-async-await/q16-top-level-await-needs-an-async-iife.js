/* =============================================================
   13-Async-Promises / 05-async-await / Q16
   ============================================================= */

// ---- QUESTION ----
// Why does top-level `await` fail in a plain .js file, and what do you use
// instead?

// ---- EXPLANATION ----
// Top-level await is a feature of ES modules only. A plain .js file run by Node
// is treated as CommonJS, which is wrapped in an ordinary function, so `await`
// outside any async function is a SyntaxError. The standard workaround is an
// async IIFE: an async function defined and called on the spot. The alternative
// is renaming the file to .mjs or setting "type": "module".

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

// Proof that top-level await is a SyntaxError in CommonJS - eval keeps it safe.
try {
  eval("await delay(1, 'never runs')");
} catch (syntaxProblem) {
  console.log("top-level await error type:", syntaxProblem.name);
}

// The workaround: define an async function and immediately call it.
(async function main() {
  console.log("inside the async IIFE");
  const configuration = await delay(20, { mode: "production" });
  console.log("awaited value:", JSON.stringify(configuration));
  console.log("this is how a CommonJS script gets to use await");
})();

// ---- OUTPUT ----
// top-level await error type: SyntaxError
// inside the async IIFE
// awaited value: {"mode":"production"}
// this is how a CommonJS script gets to use await

// ---- ANSWER ----
// A CommonJS .js file cannot use top-level await; wrap the code in an async IIFE
// (or switch the file to an ES module).
