/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q24
   ============================================================= */

// ---- QUESTION ----
// How do all of these pieces fit together in a delegated todo list?

// ---- EXPLANATION ----
// One listener on the list. closest("[data-action]") turns the pixel that was
// hit into the button that owns it, closest(".todo-item") finds the row, and
// dataset.action says what to do.
// New rows work without wiring and removed rows need no cleanup, because the
// listener lives on the parent.
// Nothing here calls stopPropagation, so analytics or menu closers higher up
// the tree still see every click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const todoList = document.getElementById("todoList");
  const todoStatus = document.getElementById("todoStatus");
  let doneCount = 0;

  todoList.addEventListener("click", function (clickEvent) {
    const actionButton = clickEvent.target.closest("[data-action]");
    if (actionButton === null) {
      return;
    }
    const todoItem = actionButton.closest(".todo-item");
    const todoId = todoItem.dataset.todoId;

    if (actionButton.dataset.action === "done") {
      todoItem.querySelector(".todo-text").style.textDecoration = "line-through";
      doneCount = doneCount + 1;
      console.log("done:", todoId);
    } else {
      todoList.removeChild(todoItem);
      console.log("removed:", todoId);
    }
    todoStatus.textContent = doneCount + " done";
  });

  const firstItem = todoList.querySelector('[data-todo-id="t1"]');
  firstItem.querySelector('[data-action="done"] .button-label').click();
  todoList.querySelector('[data-todo-id="t2"] [data-action="remove"]').click();
  console.log("rows left:", todoList.children.length, "status:", todoStatus.textContent);
}

// ---- OUTPUT ----
// Browser: the first todo gets a line through it, the second row disappears,
//          and the status line updates.
// Console: done: t1
//          removed: t2
//          rows left: 2 status: 1 done

// ---- ANSWER ----
// A real delegated widget is one parent listener plus closest() and data-action, and
// it survives every change to the list.
