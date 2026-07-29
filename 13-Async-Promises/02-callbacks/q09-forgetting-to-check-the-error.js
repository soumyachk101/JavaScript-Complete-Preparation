/* =============================================================
   13-Async-Promises / 02-callbacks / Q09
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when you forget to check the error argument of an error-first
// callback, and what does a correct handler look like?

// ---- EXPLANATION ----
// If you ignore the error argument you immediately read properties off an
// undefined result, and the TypeError is thrown inside an async callback where
// no surrounding try/catch can see it.
// The correct shape is: check the error, handle it, `return` early, and only
// then use the result.
// The trap: an early `return` is mandatory - without it both branches run.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

function loadConfiguration(configName, resultCallback) {
  delay(10, function respond() {
    if (configName !== "production") {
      resultCallback(new Error("unknown config: " + configName), undefined);
      return;
    }
    resultCallback(null, { portNumber: 8080 });
  });
}

// Careless handler: guarded here only so the demo cannot crash the process.
loadConfiguration("staging", function carelessHandler(loadError, configuration) {
  try {
    console.log("careless | port ->", configuration.portNumber);
  } catch (thrownError) {
    console.log("careless | crashed with ->", thrownError.constructor.name);
  }
});

// Correct handler.
function correctHandler(loadError, configuration) {
  if (loadError) {
    console.log("correct  | handled error ->", loadError.message);
    return;
  }
  console.log("correct  | port ->", configuration.portNumber);
}

loadConfiguration("staging", correctHandler);
loadConfiguration("production", correctHandler);

// ---- OUTPUT ----
// careless | crashed with -> TypeError
// correct  | handled error -> unknown config: staging
// correct  | port -> 8080

// ---- ANSWER ----
// Ignoring the error argument turns a handled failure into a TypeError inside
// async code; always check the error and return early before using the result.
