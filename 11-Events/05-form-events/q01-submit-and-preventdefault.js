/* =============================================================
   11-Events / 05-form-events / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you handle a form submit without letting the browser navigate away?

// ---- EXPLANATION ----
// A form fires a "submit" event when the user presses Enter in a field or
// activates a submit button. The browser default for that event is to send
// the form and load a new page, which destroys every variable you had.
// submitEvent.preventDefault() cancels that default so your code keeps
// control. The classic trap is leaving it out: the page reloads instantly
// and the student thinks the handler never ran.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoForm = document.getElementById("demoForm");

  demoForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    console.log("submit handler ran, event type:", submitEvent.type);
    console.log("navigation cancelled:", submitEvent.defaultPrevented);
  });

  // A real submit would navigate, so fire a cancelable synthetic one.
  demoForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the page stays exactly where it is, nothing reloads.
// Console: submit handler ran, event type: submit
//          navigation cancelled: true

// ---- ANSWER ----
// Listen for "submit" on the form and call preventDefault() to stop the
// browser from sending the form and reloading the page.
