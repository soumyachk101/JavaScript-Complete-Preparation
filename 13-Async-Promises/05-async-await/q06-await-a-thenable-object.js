/* =============================================================
   13-Async-Promises / 05-async-await / Q06
   ============================================================= */

// ---- QUESTION ----
// Can you `await` a plain object that is not a real Promise?

// ---- EXPLANATION ----
// Yes, if the object is "thenable", meaning it has a .then method. `await` calls
// that method and passes it a resolve function, so any object following the
// convention behaves like a promise. This is how promise libraries written before
// the native Promise still interoperate. The trap is an accidental .then property
// on a data object, which then gets treated as async machinery.

// ---- CODE ----
const thenableConfigLoader = {
  then: function (resolveCallback) {
    console.log("2. the thenable's .then was called by await");
    setTimeout(function () {
      resolveCallback({ retries: 3 });
    }, 20);
  },
};

async function readConfiguration() {
  console.log("1. about to await the thenable");
  const configuration = await thenableConfigLoader;
  console.log("3. resolved value:", JSON.stringify(configuration));
  console.log("was it a real Promise?", thenableConfigLoader instanceof Promise);
}

readConfiguration();

// ---- OUTPUT ----
// 1. about to await the thenable
// 2. the thenable's .then was called by await
// 3. resolved value: {"retries":3}
// was it a real Promise? false

// ---- ANSWER ----
// `await` works on any thenable - an object with a .then method - not just on
// real Promise instances.
