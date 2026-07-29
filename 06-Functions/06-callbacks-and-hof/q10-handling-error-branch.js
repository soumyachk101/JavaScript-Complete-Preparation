/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q10
   ============================================================= */

// ---- QUESTION ----
// How should the caller handle the error branch of an error-first callback, and what goes wrong if the error is ignored?

// ---- BEKKHA (Bangla) ----
// Caller er first kaj: "if (error) { handle koro; return; }" - tarpor success code.
// Error ignore korle data undefined thake, ar niche giye data.userName porte gele
// "Cannot read properties of null" crash ase.
// Keno guard clause bhalo: nesting kome, ar success path porishkar thake.
// Common bug: error branch e sudhu console.log kore return na deoa - tokhon dutoi chole.
// Real world e error branch e retry, default value, ba upore error forward kora hoy.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Sob somoy age error check koro, handle koro, tarpor return.
// Error ignore korle undefined/null porte giye crash hoy.
