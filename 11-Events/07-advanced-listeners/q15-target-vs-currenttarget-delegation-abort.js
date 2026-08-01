/* =============================================================
   11-Events / 07-advanced-listeners / Q15
   ============================================================= */

// ---- QUESTION ----
// In a delegated listener removed later by AbortController, what is the
// difference between event.target and event.currentTarget?

// ---- EXPLANATION ----
// event.target is the exact element the user interacted with - the span or
// row that was actually clicked. event.currentTarget is always the element
// the listener is attached to, the parent list, for as long as the listener
// is still running.
// Delegation depends on this: you read target to find out what was hit
// (usually with closest()), while currentTarget stays the stable list you
// registered on, no matter how deep the click happened.
// The trap is reading currentTarget expecting the clicked row - inside a
// delegated handler it is always the parent, not the child that was clicked.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const delegatedList = document.getElementById("delegatedList");
  const delegateAbortButton = document.getElementById("delegateAbortButton");
  const controller = new AbortController();

  delegatedList.addEventListener("click", function (clickEvent) {
    console.log("target is", clickEvent.target.tagName, "currentTarget is", clickEvent.currentTarget.id);
  }, { signal: controller.signal });

  const firstRowSpan = delegatedList.querySelector('[data-item-id="d1"] span');
  firstRowSpan.click();

  delegateAbortButton.addEventListener("click", function () {
    controller.abort();
    console.log("delegated listener removed");
  });
}

// ---- OUTPUT ----
// Browser: clicking the inner span still reports the list as currentTarget.
// Console: target is SPAN currentTarget is delegatedList

// ---- ANSWER ----
// target is whatever element was actually clicked; currentTarget is always the
// element the delegated listener is attached to.
