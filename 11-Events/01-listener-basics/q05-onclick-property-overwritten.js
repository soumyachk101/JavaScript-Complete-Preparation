/* =============================================================
   11-Events / 01-listener-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign the `onclick` property twice on the same
// element, and how is that different from `addEventListener`?

// ---- EXPLANATION ----
// element.onclick is an ordinary property, so a second assignment overwrites
// the first one exactly like reassigning any variable.
// addEventListener keeps a list instead, so every registered handler runs.
// The trap shows up when two scripts both set onclick: the later script
// silently deletes the earlier behaviour and nothing warns you.
// Setting onclick to null is the only way to remove a property handler.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const propertyButton = document.getElementById("propertyButton");

  propertyButton.onclick = function () {
    console.log("first onclick property handler");
  };

  propertyButton.onclick = function () {
    console.log("second onclick property handler wins");
  };

  propertyButton.addEventListener("click", function () {
    console.log("listener one still runs");
  });

  propertyButton.addEventListener("click", function () {
    console.log("listener two also still runs");
  });

  propertyButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the Property button logs three lines, never the first
//          onclick handler.
// Console: second onclick property handler wins
//          listener one still runs
//          listener two also still runs

// ---- ANSWER ----
// onclick holds one handler and gets overwritten; addEventListener stacks
// handlers and keeps every one of them.
