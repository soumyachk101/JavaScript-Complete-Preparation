/* =============================================================
   10-DOM / 06-traversal / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you ask "does this element match this selector?" without selecting again?

// ---- EXPLANATION ----
// matches(selector) returns true or false for the element you already hold.
// It accepts any CSS selector, so you can test class, tag, attribute and even
// pseudo-classes like :first-child in one readable call.
// It is much clearer than stringing together classList.contains checks, and it
// is the standard filter inside a delegated event handler.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const doneTaskItem = document.querySelector("#taskList .done");

  console.log("is it an li?", doneTaskItem.matches("li"));
  console.log("does it have .done?", doneTaskItem.matches(".done"));
  console.log("is it a direct child of #taskList?", doneTaskItem.matches("#taskList > li"));
  console.log("is it the first child?", doneTaskItem.matches(":first-child"));
  console.log("is it a button?", doneTaskItem.matches("button"));

  const taskItems = document.querySelectorAll("#taskList > li");
  const unfinishedCount = Array.from(taskItems).filter(function (taskItem) {
    return !taskItem.matches(".done");
  }).length;
  console.log("unfinished tasks:", unfinishedCount);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: is it an li? true
//          does it have .done? true
//          is it a direct child of #taskList? true
//          is it the first child? false
//          is it a button? false
//          unfinished tasks: 2

// ---- ANSWER ----
// matches(selector) tests an element you already have against any CSS selector and
// returns a boolean.
