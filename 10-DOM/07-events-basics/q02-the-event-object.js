/* =============================================================
   10-DOM / 07-events-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the argument the browser passes into an event handler?

// ---- EXPLANATION ----
// The browser always passes ONE argument to your handler: the event object.
// It describes what happened - which element, what kind of event, where the
// mouse was, which key was pressed.
// You do not create it; you just accept it as a parameter and read from it.
// Name it clearly (clickEvent) rather than the usual single letter.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function (clickEvent) {
    console.log("Is it an Event?", clickEvent instanceof Event);
    console.log("Constructor name:", clickEvent.constructor.name);
    console.log("Which element:", clickEvent.target.id);
    console.log("Is it a trusted user click?", clickEvent.isTrusted);
  });

  actionButton.click();
}

// ---- OUTPUT ----
// Browser: no visible change; the details appear in the console.
// Console: Is it an Event? true
//          Constructor name: PointerEvent
//          Which element: actionButton
//          Is it a trusted user click? false

// ---- ANSWER ----
// The handler receives one event object describing everything about what just happened.
