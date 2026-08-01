/* =============================================================
   11-Events / 07-advanced-listeners / Q17
   ============================================================= */

// ---- QUESTION ----
// How can a listener tell a real user click apart from one triggered by code?

// ---- EXPLANATION ----
// Every Event object has an isTrusted property. Events the browser creates in
// response to real user input (a mouse click, a key press) have isTrusted
// true. Events created in JavaScript with new CustomEvent(...) or new
// Event(...) and fired with dispatchEvent, or triggered via element.click(),
// have isTrusted false.
// This lets code distinguish "a person actually did this" from "some script
// simulated this", which matters for things like fraud checks or analytics.
// The trap is assuming .click() counts as a real click - it runs the same
// listeners, but isTrusted still reports false.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const trustButton = document.getElementById("trustButton");

  trustButton.addEventListener("click", function (clickEvent) {
    console.log("click received, isTrusted:", clickEvent.isTrusted);
  });

  trustButton.click();
  console.log("a real mouse click on this button would log isTrusted: true instead");
}

// ---- OUTPUT ----
// Browser: script-triggered clicks always report isTrusted as false.
// Console: click received, isTrusted: false
//          a real mouse click on this button would log isTrusted: true instead

// ---- ANSWER ----
// event.isTrusted is true only for events the browser generated from real user
// input, and false for anything dispatched or triggered by JavaScript.
