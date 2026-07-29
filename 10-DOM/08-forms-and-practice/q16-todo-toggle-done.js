/* =============================================================
   10-DOM / 08-forms-and-practice / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you mark a task as done by clicking its text?

// ---- EXPLANATION ----
// Keep the look in CSS: a `.done` class that strikes the text through.
// JavaScript only flips the class with `classList.toggle("done")`, which adds
// it when absent and removes it when present, and returns the new state.
// Delegate from the `<ul>` again, and ignore clicks that landed on the delete
// button so one click does not both delete and toggle.
// `classList.contains("done")` is how you read the state back later.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.addEventListener("click", function (clickEvent) {
    if (clickEvent.target.classList.contains("delete-button")) {
      return;
    }

    const currentListItem = clickEvent.target.closest("li");
    if (!currentListItem) {
      return;
    }

    const isNowDone = currentListItem.classList.toggle("done");
    console.log("toggled:", currentListItem.firstChild.textContent.trim(), "-> done:", isNowDone);

    const doneCount = taskListElement.querySelectorAll("li.done").length;
    document.getElementById("outputBox").textContent = doneCount + " of " + taskListElement.children.length + " done";
  });

  taskListElement.children[0].click();
}

// ---- OUTPUT ----
// Browser: the first task gets a line through it and #outputBox shows
//          "1 of 2 done". Clicking it again removes the line.
// Console: toggled: Read the docs -> done: true

// ---- ANSWER ----
// `classList.toggle("done")` flips the class and returns whether it is now on.
