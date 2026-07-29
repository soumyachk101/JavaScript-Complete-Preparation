/* =============================================================
   10-DOM / 02-selecting-elements / Q21
   ============================================================= */

// ---- QUESTION ----
// Why should you store a selected element in a variable instead of selecting it again and again?

// ---- BEKKHA (Bangla) ----
// Protibar querySelector call korle browser abar DOM khoje - loop-er
// bhitore eta sotti-i slow.
// Ekbar select kore variable-e rekhe dao (eta "caching the element").
// Trap: element-ta jodi por-e replace kore dao (innerHTML re-render),
// tokhon purano variable detached element dhore rakhe - abar select korte hobe.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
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

  console.log("Bar bar select:", repeatedSelectTime.toFixed(2), "ms");
  console.log("Cache kora element:", cachedTime.toFixed(2), "ms");
}

// ---- OUTPUT ----
// Console: Bar bar select: 3.40 ms
//          Cache kora element: 1.10 ms
// (Exact number machine-e alada, kintu cache kora ta prai sob somoy komm.)

// ---- UTTOR (short answer) ----
// Ekbar select kore variable-e rakho - loop-er bhitore bar bar select kora slow.
