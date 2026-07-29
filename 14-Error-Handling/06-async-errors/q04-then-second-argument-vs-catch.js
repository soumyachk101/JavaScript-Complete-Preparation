/* =============================================================
   14-Error-Handling / 06-async-errors / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the subtle difference between .then(onOk, onFail) and .then().catch()?

// ---- EXPLANATION ----
// .then takes a second argument that handles a rejection from the promise it is
// attached to. .catch(handler) is only shorthand for .then(undefined, handler).
// The difference is scope: the second argument of a .then cannot see an error
// thrown by the success handler sitting right next to it, because that handler
// is already running when the error happens.
// A .catch placed after the .then does see it, which is why it is the safer form.

// ---- CODE ----
function loadTemperature() {
  return Promise.resolve(31);
}

async function main() {
  await loadTemperature()
    .then(
      (celsius) => {
        throw new Error("formatting failed for " + celsius);
      },
      (error) => console.log("second argument (not reached):", error.message)
    )
    .catch((error) => console.log("outer catch saw:", error.message));

  await loadTemperature()
    .then((celsius) => {
      throw new Error("formatting failed for " + celsius);
    })
    .catch((error) => console.log("catch after then saw:", error.message));

  await Promise.reject(new Error("sensor offline")).then(
    (celsius) => console.log("never runs:", celsius),
    (error) => console.log("second argument handled:", error.message)
  );

  console.log("both forms handle upstream failures, only .catch sees its sibling");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Both handle an upstream rejection, but .then's second argument cannot catch an
// error thrown by the success handler in the same .then, while a later .catch can.
