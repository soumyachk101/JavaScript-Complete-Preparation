/* =============================================================
   10-DOM / 02-selecting-elements / Q21
   ============================================================= */

// ---- QUESTION ----
// Why should you store a selected element in a variable instead of selecting it again and again?

// ---- EXPLANATION ----
// Calling querySelector every time makes the browser search the DOM again
// - inside a loop, this is genuinely slow.
// Select it once and store it in a variable (this is called "caching the element").
// Trap: if the element gets replaced later (an innerHTML re-render), the
// old variable holds a detached element - you'd need to select it again.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");

  const startTime = performance.now();
  for (let repeatIndex = 0; repeatIndex < 5000; repeatIndex++) {
    document.getElementById("outputBox");
  }
  const repeatedSelectTime = performance.now() - startTime;

  const cachedStartTime = performance.now();
  for (let repeatIndex = 0; repeatIndex < 5000; repeatIndex++) {
    outputBoxElement.dataset.counter = repeatIndex;
  }
  const cachedTime = performance.now() - cachedStartTime;

  console.log("selecting repeatedly:", repeatedSelectTime.toFixed(2), "ms");
  console.log("using a cached element:", cachedTime.toFixed(2), "ms");
}

// ---- OUTPUT ----
// Console: selecting repeatedly: 3.40 ms
//          using a cached element: 1.10 ms
// (The exact numbers vary by machine, but caching is almost always faster.)

// ---- ANSWER ----
// Select once and store it in a variable - repeatedly selecting inside a loop is slow.
