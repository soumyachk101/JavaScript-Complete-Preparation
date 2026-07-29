/* =============================================================
   11-Events / 01-listener-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens if you add the exact same function as a listener twice?

// ---- EXPLANATION ----
// The browser ignores the duplicate. If the type, the function reference and
// the capture flag all match an existing listener, the second call is a
// no-op and the handler still runs once per event.
// This only works for the same function reference. Two separate inline
// functions with identical bodies are different objects, so both are stored
// and the handler output appears twice.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const dupButton = document.getElementById("dupButton");

  function handleDuplicateClick() {
    console.log("named handler ran once even though it was added 3 times");
  }

  dupButton.addEventListener("click", handleDuplicateClick);
  dupButton.addEventListener("click", handleDuplicateClick);
  dupButton.addEventListener("click", handleDuplicateClick);

  dupButton.addEventListener("click", function () {
    console.log("inline copy");
  });
  dupButton.addEventListener("click", function () {
    console.log("inline copy");
  });

  dupButton.click();
}

// ---- OUTPUT ----
// Browser: one click on the Duplicate button logs three lines.
// Console: named handler ran once even though it was added 3 times
//          inline copy
//          inline copy

// ---- ANSWER ----
// Identical registrations are deduplicated by the browser, but only when the
// function reference is literally the same object.
