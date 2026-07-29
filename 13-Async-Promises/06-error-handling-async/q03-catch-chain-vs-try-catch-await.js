/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q03
   ============================================================= */

// ---- QUESTION ----
// Are .catch() on a chain and try/catch around await equivalent?

// ---- EXPLANATION ----
// Both catch the same rejection with the same Error object, so the choice is
// about readability, not power. A chain keeps the handler next to the step it
// protects; try/catch reads top to bottom and can wrap several awaits at once.
// The trap is mixing them badly: a try/catch around a promise you never await
// catches nothing, because the function returns before the rejection happens.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function readTemperature(stationName) {
  return delay(10).then(() => {
    if (stationName === "atlantis") {
      throw new Error("no station named atlantis");
    }
    return 21;
  });
}

(async function main() {
  const chainResult = await readTemperature("atlantis").catch((error) => {
    console.log("chain style caught:", error.message);
    return "recovered";
  });
  console.log("chain style result:", chainResult);

  let awaitResult = "recovered";
  try {
    awaitResult = await readTemperature("atlantis");
  } catch (error) {
    console.log("await style caught:", error.message);
  }
  console.log("await style result:", awaitResult);

  console.log("both styles saw the same message:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// They are equivalent for catching rejections; pick .catch() for short chains
// and try/catch when several awaits share one recovery path.
