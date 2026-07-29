/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q07
   ============================================================= */

// ---- QUESTION ----
// Why would you catch an error and then throw it again?

// ---- EXPLANATION ----
// A low level function often knows something useful to log but cannot decide
// what the program should do next, so it logs and rethrows.
// Rethrowing keeps the caller's try/catch in charge of the recovery policy
// while still leaving a trace at the place where the failure was noticed.
// The trap is catching without rethrowing: the caller then believes the call
// succeeded and continues with missing or undefined data.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function readConfigFile(fileName) {
  await delay(10);
  throw new Error("cannot read " + fileName);
}

async function loadConfigWithLogging(fileName) {
  try {
    return await readConfigFile(fileName);
  } catch (error) {
    console.log("inner layer logged:", error.message);
    throw error;
  }
}

async function loadConfigAndSwallow(fileName) {
  try {
    return await readConfigFile(fileName);
  } catch (error) {
    console.log("inner layer swallowed:", error.message);
  }
}

(async function main() {
  try {
    await loadConfigWithLogging("app.json");
  } catch (error) {
    console.log("outer layer also handled it:", error.message);
  }

  const swallowedResult = await loadConfigAndSwallow("app.json");
  console.log("swallowed version returned:", swallowedResult);
  console.log("caller was misled by the swallowed error:", swallowedResult === undefined);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Rethrow when you only want to log or annotate; swallowing an error hides the
// failure and hands the caller undefined data instead.
