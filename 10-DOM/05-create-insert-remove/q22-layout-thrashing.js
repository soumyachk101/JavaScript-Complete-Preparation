/* =============================================================
   10-DOM / 05-create-insert-remove / Q22
   ============================================================= */

// ---- QUESTION ----
// What is layout thrashing, and how do you get rid of it?

// ---- EXPLANATION ----
// The browser queues up your style writes and flushes them lazily. But the
// moment you READ a layout value - offsetWidth, offsetHeight, getBoundingClientRect
// - it must flush everything queued and recalculate right now.
// Alternating write, read, write, read inside a loop forces one full layout per
// iteration. That is layout thrashing.
// The fix is to separate the phases: read everything first, then write everything.
// Reading a value that never changes? Read it once, outside the loop.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const benchBoxElement = document.getElementById("benchBox");
  const rowsFragment = document.createDocumentFragment();
  for (let itemIndex = 0; itemIndex < 300; itemIndex += 1) {
    rowsFragment.append(document.createElement("p"));
  }
  benchBoxElement.append(rowsFragment);
  const rowElements = benchBoxElement.children;

  const thrashStart = performance.now();
  for (const rowElement of rowElements) {
    rowElement.style.width = benchBoxElement.offsetWidth / 2 + "px";
  }
  const thrashMilliseconds = performance.now() - thrashStart;

  const cleanStart = performance.now();
  const halfWidth = benchBoxElement.offsetWidth / 2;
  for (const rowElement of rowElements) {
    rowElement.style.width = halfWidth + "px";
  }
  const cleanMilliseconds = performance.now() - cleanStart;

  console.log("read inside the write loop:", thrashMilliseconds.toFixed(1), "ms");
  console.log("read once, then write:", cleanMilliseconds.toFixed(1), "ms");
}

// ---- OUTPUT ----
// Browser: the bench box fills with 300 thin rows, each half the box's width.
// Console: read inside the write loop: 18.3 ms
//          read once, then write: 1.2 ms
//          (numbers differ per machine; the gap is the point)

// ---- ANSWER ----
// Reading a layout value inside a write loop forces a recalculation every pass - read first, then write.
