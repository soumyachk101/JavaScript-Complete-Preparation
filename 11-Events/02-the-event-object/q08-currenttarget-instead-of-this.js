/* =============================================================
   11-Events / 02-the-event-object / Q08
   ============================================================= */

// ---- QUESTION ----
// Why is event.currentTarget a safer habit than `this` inside handlers?

// ---- EXPLANATION ----
// `this` depends on how the function is invoked, so it changes when the handler
// is wrapped in an arrow function, passed to another helper, or written as an
// arrow function itself.
// event.currentTarget is a property of the event object, so it is correct in
// every one of those cases.
// Below the same named function is registered directly and also through an
// arrow wrapper, and currentTarget reports the element both times.
// The trap is mixing both styles in one codebase and debugging the difference.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const safeButton = document.getElementById("safeButton");

  function handleSafeClick(clickEvent) {
    console.log("currentTarget id:", clickEvent.currentTarget.id);
  }

  safeButton.addEventListener("click", handleSafeClick);
  safeButton.addEventListener("click", function (clickEvent) {
    handleSafeClick(clickEvent);
  });

  safeButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the button logs two lines.
// Console: currentTarget id: safeButton
//          currentTarget id: safeButton

// ---- ANSWER ----
// Read the element from event.currentTarget so wrapping the handler cannot break it.
