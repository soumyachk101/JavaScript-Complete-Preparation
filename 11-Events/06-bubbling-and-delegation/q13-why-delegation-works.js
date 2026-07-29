/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q13
   ============================================================= */

// ---- QUESTION ----
// Why can a single listener on a parent handle clicks on all of its children?

// ---- EXPLANATION ----
// Because clicks bubble. A click on a child element travels up through the
// parent, so a listener on the parent receives it without ever being attached
// to the child.
// That is the entire mechanism behind event delegation - there is no magic and
// no extra API, only bubbling.
// The trap is forgetting that non-bubbling events such as focus and load
// cannot be delegated this way.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const itemList = document.getElementById("itemList");

  itemList.addEventListener("click", function (clickEvent) {
    console.log("the list listener heard a click on:", clickEvent.target.dataset.itemId);
    console.log("currentTarget is always the list:", clickEvent.currentTarget.id);
  });

  const listItems = itemList.querySelectorAll(".list-item");
  console.log("children:", listItems.length, "listeners:", 1);
  listItems[0].click();
  listItems[2].click();
}

// ---- OUTPUT ----
// Browser: clicking any list row is handled by the one listener on the list.
// Console: children: 3 listeners: 1
//          the list listener heard a click on: i1
//          currentTarget is always the list: itemList
//          the list listener heard a click on: i3
//          currentTarget is always the list: itemList

// ---- ANSWER ----
// Delegation works purely because events bubble from the child up to the parent that
// holds the listener.
