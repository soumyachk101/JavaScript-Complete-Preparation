/* =============================================================
   11-Events / 07-advanced-listeners / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you attach custom data to a CustomEvent so listeners can read it?

// ---- EXPLANATION ----
// The second argument to CustomEvent accepts a detail property, and whatever
// value you put there shows up on event.detail inside every listener.
// detail can be any JavaScript value - a number, a string, or a whole object -
// which makes CustomEvent a simple way to pass structured data through the
// DOM event system.
// The trap is trying to read event.detail on a plain built-in event like
// click - only CustomEvent (and events built from it) carry that property.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const customEventTarget = document.getElementById("customEventTarget");

  customEventTarget.addEventListener("cart:item-added", function (itemAddedEvent) {
    console.log("item added:", itemAddedEvent.detail.name, "qty", itemAddedEvent.detail.quantity);
  });

  const itemAddedEvent = new CustomEvent("cart:item-added", {
    detail: { name: "Notebook", quantity: 2 }
  });
  customEventTarget.dispatchEvent(itemAddedEvent);
}

// ---- OUTPUT ----
// Browser: dispatching the event delivers the payload object to the listener.
// Console: item added: Notebook qty 2

// ---- ANSWER ----
// Pass { detail: someValue } to the CustomEvent constructor, and every
// listener reads it back as event.detail.
