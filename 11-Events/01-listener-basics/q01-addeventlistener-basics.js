/* =============================================================
   11-Events / 01-listener-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you make a button react to a click using `addEventListener`?

// ---- EXPLANATION ----
// addEventListener wires a function to an event name on one element.
// The event name is a plain string without the "on" prefix: "click", not
// "onclick". The function is a callback - the browser calls it for you when
// the event happens, so you must pass the function itself, never call it.
// The classic trap is writing handleClick() instead of handleClick, which
// runs the function immediately and registers its return value instead.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function (clickEvent) {
    console.log("The action button was clicked, event type:", clickEvent.type);
  });

  console.log("Listener attached to the action button.");

  // A real user click cannot happen in a headless run, so fire one here.
  actionButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visible changes; clicking Action logs a line each time.
// Console: Listener attached to the action button.
//          The action button was clicked, event type: click

// ---- ANSWER ----
// element.addEventListener("click", handler) runs handler every time that
// event happens on that element.
