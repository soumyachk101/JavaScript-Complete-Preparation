/* =============================================================
   11-Events / 02-the-event-object / Q14
   ============================================================= */

// ---- QUESTION ----
// How can a later handler find out that someone already called preventDefault?

// ---- EXPLANATION ----
// event.defaultPrevented is a read only boolean that flips to true the moment
// preventDefault succeeds on that event.
// Because the same event object travels up the tree, a parent listener can read
// the flag and skip work that a child has already handled.
// It is a polite way to cooperate without needing stopPropagation.
// The trap is expecting the flag to be true before preventDefault is called or
// on an event that is not cancelable, where the call is ignored.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const saveBox = document.getElementById("saveBox");
  const saveLink = document.getElementById("saveLink");

  saveLink.addEventListener("click", function (clickEvent) {
    console.log("before the call:", clickEvent.defaultPrevented);
    clickEvent.preventDefault();
    console.log("after the call:", clickEvent.defaultPrevented);
  });

  saveBox.addEventListener("click", function (clickEvent) {
    console.log("parent sees defaultPrevented:", clickEvent.defaultPrevented);
  });

  saveLink.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the save link does not navigate; the parent logs what it saw.
// Console: before the call: false
//          after the call: true
//          parent sees defaultPrevented: true

// ---- ANSWER ----
// defaultPrevented reports whether preventDefault has already been called on this event.
