/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q10
   ============================================================= */

// ---- QUESTION ----
// How should the caller handle the error branch of an error-first callback, and what goes wrong if the error is ignored?

// ---- EXPLANATION ----
// The caller's first job: "if (error) { handle it; return; }" - then the success code.
// Ignoring the error leaves data as undefined, and later reading data.userName
// crashes with "Cannot read properties of null".
// Why a guard clause is good: nesting is reduced, and the success path stays clear.
// Common bug: only console.log-ging in the error branch without returning - then both run.
// In the real world, the error branch is used for retry, a default value, or forwarding the error upward.

// ---- CODE ----
function readConfigValue(configKey, resultCallback) {
  const configStore = { port: 3000, host: "localhost" };
  setTimeout(() => {
    if (!(configKey in configStore)) {
      resultCallback(new Error("missing config key: " + configKey));
      return;
    }
    resultCallback(null, configStore[configKey]);
  }, 20);
}

// good handling with a guard clause
readConfigValue("port", function handlePort(readError, configValue) {
  if (readError) {
    console.log("could not read port, using default 8080 because:", readError.message);
    return;
  }
  console.log("port loaded from config:", configValue);
});

// error branch with a sensible fallback
readConfigValue("timeout", (readError, configValue) => {
  const finalTimeout = readError ? 5000 : configValue;
  if (readError) {
    console.log("fallback used, reason:", readError.message);
  }
  console.log("finalTimeout:", finalTimeout);
});

// what happens when the error is ignored
readConfigValue("database", (readError, configValue) => {
  try {
    console.log("ignoring readError and using configValue directly ...");
    console.log("configValue length:", configValue.length);
  } catch (caughtError) {
    console.log("crash caught:", caughtError.message);
    console.log("this is exactly why the error branch must be handled first");
  }
});

console.log("all three config reads are queued");

// ---- OUTPUT ----
// all three config reads are queued
// port loaded from config: 3000
// fallback used, reason: missing config key: timeout
// finalTimeout: 5000
// ignoring readError and using configValue directly ...
// crash caught: Cannot read properties of undefined (reading 'length')
// this is exactly why the error branch must be handled first

// ---- ANSWER ----
// Always check the error first, handle it, then return.
// Ignoring the error causes a crash when reading undefined/null.
