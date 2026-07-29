/* =============================================================
   10-DOM / 08-forms-and-practice / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you delete a task, including tasks added after the page loaded?

// ---- EXPLANATION ----
// Attaching a listener to each delete button only covers the buttons that
// exist right now — new ones added later are dead.
// Event delegation fixes this: put ONE listener on the `<ul>` and let clicks
// bubble up to it.
// Inside, check `clickEvent.target` to see what was really clicked, then use
// `.closest("li")` to walk up to the row and `.remove()` it.
// One listener, works forever, survives every future insert.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.addEventListener("click", function (clickEvent) {
    if (!clickEvent.target.classList.contains("delete-button")) {
      return;
    }

    const currentListItem = clickEvent.target.closest("li");
    console.log("deleting:", currentListItem.textContent.replace("x", "").trim());
    currentListItem.remove();
    console.log("tasks left:", taskListElement.children.length);
  });

  const brandNewItem = document.createElement("li");
  brandNewItem.textContent = "Added after the listener ";
  const brandNewDeleteButton = document.createElement("button");
  brandNewDeleteButton.className = "delete-button";
  brandNewDeleteButton.textContent = "x";
  brandNewItem.appendChild(brandNewDeleteButton);
  taskListElement.appendChild(brandNewItem);

  brandNewDeleteButton.click();
}

// ---- OUTPUT ----
// Browser: the new row appears and disappears at once; clicking any "x"
//          removes that row, old or new.
// Console: deleting: Added after the listener
//          tasks left: 2

// ---- ANSWER ----
// One delegated listener on the list, filter with `event.target`, remove with `closest("li")`.
