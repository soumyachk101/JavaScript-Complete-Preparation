/* =============================================================
   10-DOM / 07-events-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does event delegation keep working for list items added later?

// ---- EXPLANATION ----
// A listener attached directly to an element belongs to THAT element, so a
// row created after the wiring code ran has no handler and feels dead.
// A delegated listener lives on the parent and only cares about what bubbles
// up to it, so any future child is covered for free.
// This is the main reason delegation is the default choice for lists, tables
// and anything rendered from data.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.addEventListener("click", function (clickEvent) {
    const clickedButton = clickEvent.target.closest(".delete-button");
    if (clickedButton === null) return;
    console.log("Handled task:", clickedButton.dataset.taskId);
  });

  const newListItem = document.createElement("li");
  newListItem.className = "task";
  newListItem.innerHTML = 'Added later <button class="delete-button" data-task-id="t99">Delete</button>';
  taskListElement.appendChild(newListItem);

  console.log("New row added AFTER the listener was attached.");
  newListItem.querySelector(".delete-button").click();
}

// ---- OUTPUT ----
// Browser: a fourth row appears and its Delete button works immediately.
// Console: New row added AFTER the listener was attached.
//          Handled task: t99

// ---- ANSWER ----
// The listener sits on the parent, so it catches clicks from children that did not exist yet.
