/* =============================================================
   10-DOM / 05-create-insert-remove / Q24
   ============================================================= */

// ---- QUESTION ----
// Practice: render an array of task objects into the list, then remove one and
// render again.

// ---- EXPLANATION ----
// This puts the whole folder together: build each row off-document in a
// fragment, then hand the container the fragment with replaceChildren so the old
// rows are cleared and the new ones go in with a single write.
// Because render() always rebuilds from the array, "deleting a task" is just
// removing it from the array and calling render() again - the DOM follows the
// data instead of the other way round.
// data-id on each row is what lets a click handler map an element back to a task.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  let taskRecords = [
    { id: 1, title: "Read the docs", done: true },
    { id: 2, title: "Write the code", done: false },
    { id: 3, title: "Ship it", done: false }
  ];

  const renderTaskList = function () {
    const listFragment = document.createDocumentFragment();
    taskRecords.forEach(function (taskRecord) {
      const taskItemElement = document.createElement("li");
      taskItemElement.className = taskRecord.done ? "task task-done" : "task";
      taskItemElement.dataset.id = String(taskRecord.id);
      taskItemElement.textContent = taskRecord.title;
      listFragment.append(taskItemElement);
    });
    taskListElement.replaceChildren(listFragment);
  };

  renderTaskList();
  console.log("rendered rows:", taskListElement.children.length);
  console.log("first row id:", taskListElement.firstElementChild.dataset.id);

  taskRecords = taskRecords.filter(function (taskRecord) {
    return taskRecord.id !== 2;
  });
  renderTaskList();

  console.log("rows after deleting task 2:", taskListElement.children.length);
  console.log("remaining titles:", [...taskListElement.children].map(function (rowElement) {
    return rowElement.textContent;
  }).join(", "));
}

// ---- OUTPUT ----
// Browser: the three starting tasks are replaced by the rendered ones (the done
//          one struck through), then "Write the code" disappears.
// Console: rendered rows: 3
//          first row id: 1
//          rows after deleting task 2: 2
//          remaining titles: Read the docs, Ship it

// ---- ANSWER ----
// Change the array, then re-render it into a fragment and hand it over with replaceChildren - the DOM follows the data.
