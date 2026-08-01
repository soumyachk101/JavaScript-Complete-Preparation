/* =============================================================
   11-Events / 07-advanced-listeners / Q16
   ============================================================= */

// ---- QUESTION ----
// Do you need to manually remove a listener before deleting the element it is
// attached to?

// ---- EXPLANATION ----
// No - once an element is removed from the DOM and nothing else references
// it, the garbage collector can reclaim the element along with any listeners
// attached directly to it. There is no leak from the element itself.
// The real risk is a listener on an ANCESTOR (like a delegated list) that
// keeps a reference to the removed child in its own closure - that keeps the
// child alive even though it is gone from the page.
// The trap is calling removeEventListener defensively on every child before
// removing it - harmless, but unnecessary work for listeners the child itself
// owns.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const removableContainer = document.getElementById("removableContainer");
  const removableChild = document.getElementById("removableChild");
  const removeElementButton = document.getElementById("removeElementButton");

  removableChild.addEventListener("click", function () {
    console.log("removable child clicked");
  });

  removeElementButton.addEventListener("click", function () {
    removableContainer.removeChild(removableChild);
    console.log("child removed from the DOM, its own listener goes with it");
  });

  removeElementButton.click();
  console.log("remaining children in container:", removableContainer.children.length);
}

// ---- OUTPUT ----
// Browser: clicking "Remove the child" deletes the button and its listener together.
// Console: child removed from the DOM, its own listener goes with it
//          remaining children in container: 0

// ---- ANSWER ----
// Listeners attached directly to a removed element are cleaned up with it; only
// listeners on a surviving ancestor that reference the removed element need
// manual cleanup.
