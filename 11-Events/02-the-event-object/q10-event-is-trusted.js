/* =============================================================
   11-Events / 02-the-event-object / Q10
   ============================================================= */

// ---- QUESTION ----
// How can a handler tell a real user click apart from one fired by script?

// ---- EXPLANATION ----
// event.isTrusted is true only when the browser itself generated the event
// from a real user action such as a physical click or key press.
// Anything your code dispatches, including element.click() and dispatchEvent,
// arrives with isTrusted set to false.
// Some browser features only respond to trusted events, which is why a
// scripted click cannot open a popup or start a download.
// The trap is trying to fake trust by setting the property, which is read only.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const trustButton = document.getElementById("trustButton");

  trustButton.addEventListener("click", function (clickEvent) {
    console.log("isTrusted:", clickEvent.isTrusted);
  });

  trustButton.click();
  trustButton.dispatchEvent(new MouseEvent("click"));
  console.log("A real mouse click on the button would log true instead.");
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking with a real mouse logs true.
// Console: isTrusted: false
//          isTrusted: false
//          A real mouse click on the button would log true instead.

// ---- ANSWER ----
// isTrusted is true for genuine user actions and false for every scripted event.
