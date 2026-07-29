/* =============================================================
   10-DOM / 08-forms-and-practice / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you add a typed task to a list when the button is clicked?

// ---- EXPLANATION ----
// Read the input, trim it, and bail out early if it is empty — otherwise you
// get blank rows in the list.
// Build the `<li>` with createElement and textContent, not innerHTML, so a
// task called `<b>hi</b>` shows as text instead of turning into markup.
// Append with `appendChild`, then clear the input and put focus back so the
// user can type the next task straight away.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const newTaskInputElement = document.getElementById("newTaskInput");
  const addTaskButtonElement = document.getElementById("addTaskButton");
  const taskListElement = document.getElementById("taskList");

  addTaskButtonElement.addEventListener("click", function () {
    const taskText = newTaskInputElement.value.trim();
    if (!taskText) {
      console.log("nothing typed, ignoring");
      return;
    }

    const newTaskItem = document.createElement("li");
    newTaskItem.textContent = taskText;

    const deleteButtonElement = document.createElement("button");
    deleteButtonElement.className = "delete-button";
    deleteButtonElement.textContent = "x";
    newTaskItem.appendChild(deleteButtonElement);

    taskListElement.appendChild(newTaskItem);
    newTaskInputElement.value = "";
    newTaskInputElement.focus();
    console.log("added:", taskText, "| tasks now:", taskListElement.children.length);
  });

  newTaskInputElement.value = "Learn FormData";
  addTaskButtonElement.click();
}

// ---- OUTPUT ----
// Browser: a third list item "Learn FormData x" appears and the input clears.
// Console: added: Learn FormData | tasks now: 3

// ---- ANSWER ----
// Trim, reject empty, build the `<li>` with createElement + textContent, then appendChild.
