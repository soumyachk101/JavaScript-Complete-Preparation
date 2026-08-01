/* =============================================================
   11-Events / 07-advanced-listeners / Q10
   ============================================================= */

// ---- QUESTION ----
// How does adding a listener inside a loop without ever removing it cause a
// memory leak?

// ---- EXPLANATION ----
// Every addEventListener call keeps the element and the closure it references
// alive as long as the listener stays attached. If code repeatedly builds a
// new row and attaches a fresh listener without ever removing old ones, the
// count of live listeners grows without bound.
// This shows up as rising memory use and, eventually, handlers firing many
// times for what looks like one click, because stale rows and listeners were
// never cleaned up.
// The trap is calling addEventListener again on every re-render instead of
// removing the old listener first or delegating to a stable parent.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const leakyContainer = document.getElementById("leakyContainer");
  const leakyAddButton = document.getElementById("leakyAddButton");
  let listenersAttached = 0;

  function addLeakyRow() {
    const row = document.createElement("div");
    row.textContent = "row";
    leakyContainer.appendChild(row);
    row.addEventListener("click", function () {
      console.log("row clicked");
    });
    listenersAttached = listenersAttached + 1;
  }

  leakyAddButton.addEventListener("click", addLeakyRow);

  addLeakyRow();
  addLeakyRow();
  addLeakyRow();
  console.log("listeners attached so far:", listenersAttached, "- none were ever removed");
}

// ---- OUTPUT ----
// Browser: every click on "Add row" grows leakyContainer and the listener count forever.
// Console: listeners attached so far: 3 - none were ever removed

// ---- ANSWER ----
// Attaching a listener on every loop iteration or re-render without removing
// old ones keeps growing the listener count and leaking memory.
