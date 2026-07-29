/* =============================================================
   11-Events / 01-listener-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the three arguments that `addEventListener` accepts?

// ---- EXPLANATION ----
// Argument one is the event type, a lowercase string like "click" or "input".
// Argument two is the listener, a function the browser calls with an event
// object describing what happened.
// Argument three is optional: either an options object or a boolean.
// Only the first two are required, and most listeners are written with
// exactly two arguments. Forgetting that the third one exists is why many
// students never discover once, capture and passive.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const saveButton = document.getElementById("saveButton");

  function handleSaveClick(clickEvent) {
    console.log("type argument was:", clickEvent.type);
    console.log("handler argument ran on:", clickEvent.currentTarget.id);
  }

  saveButton.addEventListener("click", handleSaveClick, {
    capture: false,
    once: false,
    passive: false
  });

  console.log("addEventListener got 3 arguments: type, handler, options.");

  saveButton.click();
}

// ---- OUTPUT ----
// Browser: the Save button behaves normally; each click logs two lines.
// Console: addEventListener got 3 arguments: type, handler, options.
//          type argument was: click
//          handler argument ran on: saveButton

// ---- ANSWER ----
// addEventListener(type, handler, options) - type and handler are required,
// the third argument tunes how the listener behaves.
