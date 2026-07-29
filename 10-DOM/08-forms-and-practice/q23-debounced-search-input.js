/* =============================================================
   10-DOM / 08-forms-and-practice / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you stop a search handler from running on every single keystroke?

// ---- EXPLANATION ----
// Typing "mango" fires "input" five times. If each one hits a server, that is
// four wasted requests — and the answers can arrive out of order.
// Debouncing means: wait until the typing pauses. Every keystroke cancels the
// pending timer with `clearTimeout` and starts a new one; only the last one
// survives to fire.
// 250-300 ms is the usual delay: long enough to batch, short enough to feel instant.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputElement = document.getElementById("searchInput");
  let pendingTimerId = null;

  function runTheSearch() {
    console.log("SEARCH RUNS for:", searchInputElement.value);
    document.getElementById("outputBox").textContent = "Searched for: " + searchInputElement.value;
  }

  searchInputElement.addEventListener("input", function () {
    console.log("keystroke:", searchInputElement.value);
    clearTimeout(pendingTimerId);
    pendingTimerId = setTimeout(runTheSearch, 300);
  });

  ["m", "ma", "man", "mang", "mango"].forEach(function (partialText) {
    searchInputElement.value = partialText;
    searchInputElement.dispatchEvent(new Event("input"));
  });
}

// ---- OUTPUT ----
// Browser: nothing happens while the letters fly in, then about 300 ms later
//          #outputBox shows "Searched for: mango".
// Console: keystroke: m
//          keystroke: ma
//          keystroke: man
//          keystroke: mang
//          keystroke: mango
//          SEARCH RUNS for: mango       (once, after the pause)

// ---- ANSWER ----
// Debounce with `clearTimeout` + `setTimeout`: only the last keystroke's timer survives.
