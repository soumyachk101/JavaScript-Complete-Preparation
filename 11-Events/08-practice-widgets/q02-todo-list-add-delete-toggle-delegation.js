/* =============================================================
   11-Events / 08-practice-widgets / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you build a todo list where adding, deleting, and toggling all work
// through delegation?

// ---- EXPLANATION ----
// Adding needs its own listener on the "Add" button, since new rows do not
// exist yet to attach anything to. Delete and toggle, however, both go
// through one delegated click listener on the list itself, read via
// closest("[data-action]") the same way the bubbling-and-delegation folder
// covered.
// New rows created by "Add" automatically work with delete and toggle with no
// extra wiring, because the listener lives on the parent, not on each row.
// The trap is attaching a fresh listener to every new row on creation - that
// reintroduces the per-row listener problem delegation exists to avoid.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const todoWidgetInput = document.getElementById("todoWidgetInput");
  const todoWidgetAddButton = document.getElementById("todoWidgetAddButton");
  const todoWidgetList = document.getElementById("todoWidgetList");
  let nextTodoId = 2;

  todoWidgetAddButton.addEventListener("click", function () {
    const text = todoWidgetInput.value.trim();
    if (text === "") {
      return;
    }
    const row = document.createElement("li");
    row.className = "todo-widget-item";
    row.dataset.todoId = "w" + nextTodoId;
    nextTodoId = nextTodoId + 1;
    row.innerHTML = '<span class="todo-widget-text">' + text + '</span>' +
      '<button data-action="toggle">Toggle</button>' +
      '<button data-action="delete">Delete</button>';
    todoWidgetList.appendChild(row);
    todoWidgetInput.value = "";
    console.log("added row:", row.dataset.todoId, text);
  });

  todoWidgetList.addEventListener("click", function (clickEvent) {
    const actionButton = clickEvent.target.closest("[data-action]");
    if (actionButton === null) {
      return;
    }
    const row = actionButton.closest(".todo-widget-item");
    if (actionButton.dataset.action === "toggle") {
      row.querySelector(".todo-widget-text").classList.toggle("done");
      console.log("toggled:", row.dataset.todoId);
    } else {
      todoWidgetList.removeChild(row);
      console.log("deleted:", row.dataset.todoId);
    }
  });

  todoWidgetInput.value = "Buy milk";
  todoWidgetAddButton.click();
  todoWidgetList.querySelector('[data-todo-id="w2"] [data-action="toggle"]').click();
  todoWidgetList.querySelector('[data-todo-id="w1"] [data-action="delete"]').click();
  console.log("rows left:", todoWidgetList.children.length);
}

// ---- OUTPUT ----
// Browser: a new row appears, gets toggled, and the starter row disappears.
// Console: added row: w2 Buy milk
//          toggled: w2
//          deleted: w1
//          rows left: 1

// ---- ANSWER ----
// Add needs its own listener, but delete and toggle share one delegated
// listener on the list so new and removed rows need no extra wiring.
