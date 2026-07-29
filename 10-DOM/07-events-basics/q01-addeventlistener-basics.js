/* =============================================================
   10-DOM / 07-events-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you make an element react to a click using `addEventListener`?

// ---- EXPLANATION ----
// addEventListener takes the event NAME as a string ("click", not "onclick")
// and a function to run when that event happens on the element.
// The function is called back by the browser later - you never call it yourself.
// One element can hold many listeners, which is why this is preferred over
// the old onclick property.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function () {
    console.log("The button was clicked.");
  });

  console.log("Listener attached. Now click the button.");

  // A real click cannot happen in a headless run, so fire one here too.
  actionButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the Action button logs a line.
// Console: Listener attached. Now click the button.
//          The button was clicked.

// ---- ANSWER ----
// element.addEventListener("click", handler) runs handler every time that event happens.
