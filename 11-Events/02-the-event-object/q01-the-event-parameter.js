/* =============================================================
   11-Events / 02-the-event-object / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the single argument the browser passes into every event handler?

// ---- EXPLANATION ----
// When an event fires, the browser builds an Event object describing it and
// passes that object as the first argument of your handler.
// You do not create it and you do not call the handler yourself.
// The parameter name is yours to choose, so name it for the event it carries.
// The common trap is writing the handler with no parameter at all and then
// wondering where the information about the click went.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function (clickEvent) {
    console.log("the handler received:", typeof clickEvent);
    console.log("it is an Event:", clickEvent instanceof Event);
    console.log("event name:", clickEvent.type);
  });

  actionButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the Action button logs three lines.
// Console: the handler received: object
//          it is an Event: true
//          event name: click

// ---- ANSWER ----
// The browser hands your handler one Event object holding every detail of what happened.
