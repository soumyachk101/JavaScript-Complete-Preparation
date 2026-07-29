/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q18
   ============================================================= */

// ---- QUESTION ----
// What happens to a delegated listener when list items are removed?

// ---- EXPLANATION ----
// Nothing has to be cleaned up. The removed element never had a listener, so
// there is no handler left dangling and no reference keeping it alive.
// A detached element still fires events on itself, but it is no longer inside
// the list, so the delegated handler on the parent never hears them.
// With per item listeners you would have to call removeEventListener for each
// removed row or risk leaking memory - delegation removes that whole chore.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const itemList = document.getElementById("itemList");

  itemList.addEventListener("click", function (clickEvent) {
    const listItem = clickEvent.target.closest(".list-item");
    if (listItem === null) {
      return;
    }
    console.log("list listener heard:", listItem.dataset.itemId);
  });

  const secondItem = itemList.querySelector('[data-item-id="i2"]');
  const thirdItem = itemList.querySelector('[data-item-id="i3"]');

  secondItem.click();
  itemList.removeChild(secondItem);
  console.log("removed i2, items left:", itemList.children.length);

  secondItem.click();
  console.log("the detached item produced no line above");
  thirdItem.click();
}

// ---- OUTPUT ----
// Browser: the second row disappears; the remaining rows keep working.
// Console: list listener heard: i2
//          removed i2, items left: 2
//          the detached item produced no line above
//          list listener heard: i3

// ---- ANSWER ----
// Removing items needs no cleanup with delegation: detached elements are off the
// bubbling path, and the parent listener keeps serving the rest.
