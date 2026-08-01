/* =============================================================
   11-Events / 07-advanced-listeners / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you create your own event type instead of using a built-in one like
// click?

// ---- EXPLANATION ----
// The CustomEvent constructor builds an Event object with a name you choose,
// for example "cart:item-added". Any element can listen for it with the same
// addEventListener API used for click or scroll.
// This lets separate pieces of code talk through the DOM without importing
// each other directly - one part dispatches, another part listens.
// The trap is forgetting that a plain "new CustomEvent(name)" does not bubble
// unless you pass { bubbles: true } in the options.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const customEventTarget = document.getElementById("customEventTarget");

  customEventTarget.addEventListener("widget:ready", function (readyEvent) {
    console.log("heard custom event:", readyEvent.type);
  });

  const readyEvent = new CustomEvent("widget:ready");
  customEventTarget.dispatchEvent(readyEvent);
}

// ---- OUTPUT ----
// Browser: dispatching the custom event runs the listener just like a click would.
// Console: heard custom event: widget:ready

// ---- ANSWER ----
// new CustomEvent("name") makes an event with any name you pick, and it works
// with the same addEventListener/dispatchEvent pair as built-in events.
