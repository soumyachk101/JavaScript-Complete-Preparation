/* =============================================================
   11-Events / 02-the-event-object / Q02
   ============================================================= */

// ---- QUESTION ----
// How does one shared handler know which kind of event it is running for?

// ---- EXPLANATION ----
// event.type is a lowercase string holding the event name you registered,
// such as "click", "focus" or "blur".
// That lets a single function serve several listeners and branch on the name.
// The string never carries the "on" prefix, so it is "click" and not "onclick".
// The trap is comparing against "onclick" or against a capitalised name and
// then finding that no branch ever matches.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const typeButton = document.getElementById("typeButton");

  function reportEventType(anyEvent) {
    console.log("type ->", anyEvent.type);
  }

  typeButton.addEventListener("click", reportEventType);
  typeButton.addEventListener("focus", reportEventType);
  typeButton.addEventListener("blur", reportEventType);

  typeButton.click();
  typeButton.dispatchEvent(new Event("focus"));
  typeButton.dispatchEvent(new Event("blur"));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; three lines appear in the console.
// Console: type -> click
//          type -> focus
//          type -> blur

// ---- ANSWER ----
// event.type is the plain lowercase event name, so one function can handle many events.
