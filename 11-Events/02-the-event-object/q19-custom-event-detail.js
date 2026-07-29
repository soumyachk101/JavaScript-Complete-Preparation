/* =============================================================
   11-Events / 02-the-event-object / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you send your own data along with an event you create yourself?

// ---- EXPLANATION ----
// CustomEvent takes an options object with a detail property, and whatever you
// put there arrives untouched as event.detail in the listener.
// It can be any value: a string, a number, an object or an array.
// This is how one part of an app announces something without the listener
// needing a direct reference back to the code that fired it.
// The trap is passing the payload as a second plain argument to CustomEvent
// instead of nesting it under detail, which leaves detail as null.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cartBox = document.getElementById("cartBox");

  cartBox.addEventListener("itemAdded", function (itemAddedEvent) {
    if (itemAddedEvent.detail === null) {
      console.log("no payload was sent, detail is null");
      return;
    }
    console.log("product:", itemAddedEvent.detail.productName);
    console.log("quantity:", itemAddedEvent.detail.quantity);
  });

  cartBox.dispatchEvent(new CustomEvent("itemAdded", {
    detail: { productName: "Blue mug", quantity: 2 }
  }));

  cartBox.dispatchEvent(new CustomEvent("itemAdded"));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; the cart box logs the payload it received.
// Console: product: Blue mug
//          quantity: 2
//          no payload was sent, detail is null

// ---- ANSWER ----
// new CustomEvent(name, { detail: payload }) delivers your own data as event.detail.
