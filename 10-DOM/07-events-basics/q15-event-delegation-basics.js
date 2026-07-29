/* =============================================================
   10-DOM / 07-events-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// What is event delegation and how do you put one listener on a list?

// ---- EXPLANATION ----
// Instead of one listener per list item, you attach a single listener to the
// parent and let bubbling bring every child click to it.
// Inside the handler you look at event.target to work out which child was hit,
// and ignore clicks that landed on empty space in the parent.
// Fewer listeners means less memory and no rewiring when the list changes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.addEventListener("click", function (clickEvent) {
    const clickedElement = clickEvent.target;

    if (!clickedElement.classList.contains("delete-button")) {
      console.log("Click was not on a delete button - ignoring.");
      return;
    }
    console.log("Delete requested for:", clickedElement.dataset.taskId);
  });

  console.log("One listener now covers", taskListElement.children.length, "items.");
  taskListElement.querySelector(".delete-button").click();
}

// ---- OUTPUT ----
// Browser: clicking any Delete button in the list is handled by the single list listener.
// Console: One listener now covers 3 items.
//          Delete requested for: t1

// ---- ANSWER ----
// Delegation = one listener on the parent plus an event.target check, instead of one listener per child.
