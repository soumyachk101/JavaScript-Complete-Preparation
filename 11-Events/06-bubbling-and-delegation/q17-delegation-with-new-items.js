/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q17
   ============================================================= */

// ---- QUESTION ----
// Why do items added to a list AFTER page load still work with delegation?

// ---- EXPLANATION ----
// The listener is on the parent, not on the items, so nothing needs to be
// attached when a new item is created. As soon as the new element is in the
// DOM, its clicks bubble to the parent that already has the listener.
// With per item listeners you would have to remember to wire up every new
// element, and forgetting is the classic "the new row does nothing" bug.
// This is why delegation is the default choice for any dynamic list.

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
    console.log("clicked item:", listItem.dataset.itemId);
  });

  console.log("items before:", itemList.children.length);

  const newListItem = document.createElement("li");
  newListItem.className = "list-item";
  newListItem.dataset.itemId = "i4";
  newListItem.textContent = "Item four (added later)";
  itemList.appendChild(newListItem);

  console.log("items after:", itemList.children.length);
  console.log("listeners attached in total:", 1);

  newListItem.click();
}

// ---- OUTPUT ----
// Browser: a fourth row appears in the list and is clickable straight away.
// Console: items before: 3
//          items after: 4
//          listeners attached in total: 1
//          clicked item: i4

// ---- ANSWER ----
// Delegated listeners cover future children automatically, because the listener lives
// on the parent that outlives them.
