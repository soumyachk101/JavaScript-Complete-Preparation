/* =============================================================
   11-Events / 02-the-event-object / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you read data-* attributes from the element that was clicked?

// ---- EXPLANATION ----
// Any attribute written as data-something is available on the element through
// the dataset object, so event.target.dataset gives you the clicked element's
// own data.
// Hyphenated names become camelCase, so data-item-id is read as dataset.itemId.
// Every value comes back as a string, even when it looks like a number.
// The trap is writing dataset["item-id"], which is undefined, or comparing the
// value to a number without converting it first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const toolbar = document.getElementById("toolbar");

  toolbar.addEventListener("click", function (clickEvent) {
    const clickedButton = clickEvent.target;
    console.log("action:", clickedButton.dataset.action);
    console.log("item id:", clickedButton.dataset.itemId, "type:", typeof clickedButton.dataset.itemId);
  });

  document.getElementById("copyButton").click();
  document.getElementById("deleteButton").click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; each toolbar button logs its own data.
// Console: action: copy
//          item id: 42 type: string
//          action: delete
//          item id: 43 type: string

// ---- ANSWER ----
// event.target.dataset exposes the clicked element's data-* attributes as camelCase strings.
