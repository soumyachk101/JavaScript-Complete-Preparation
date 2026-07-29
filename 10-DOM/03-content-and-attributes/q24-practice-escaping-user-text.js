/* =============================================================
   10-DOM / 03-content-and-attributes / Q24
   ============================================================= */

// ---- QUESTION ----
// Practice: how do you take whatever a user typed and show it safely, even
// inside a template string that has to go through innerHTML?

// ---- EXPLANATION ----
// The browser already owns a correct HTML escaper: assign the raw text to a
// throwaway element's textContent, then read that element's innerHTML back.
// What comes out has <, >, & already escaped, so it is safe to concatenate
// into markup you build yourself.
// If you have the choice, skip escaping entirely and build nodes with
// createElement plus textContent - fewer steps and nothing to get wrong.
// This wraps up the section: markup you wrote -> innerHTML, user text -> textContent.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const escapeHelperElement = document.createElement("span");

  function escapeUserText(rawText) {
    escapeHelperElement.textContent = rawText;
    return escapeHelperElement.innerHTML;
  }

  const rawTaskName = '<img src=x onerror="console.log(\'hacked\')"> & run';
  const escapedTaskName = escapeUserText(rawTaskName);
  console.log("escaped:", escapedTaskName);

  taskListElement.insertAdjacentHTML("beforeend", "<li class='task'>" + escapedTaskName + "</li>");
  console.log("did an img sneak in?", taskListElement.querySelector("img") !== null);
  console.log("last item reads:", taskListElement.lastElementChild.textContent);

  const saferTaskItem = document.createElement("li");
  saferTaskItem.className = "task";
  saferTaskItem.textContent = rawTaskName;
  taskListElement.appendChild(saferTaskItem);
  console.log("node-building needed no escaping at all:", saferTaskItem.textContent === rawTaskName);
}

// ---- OUTPUT ----
// Browser: two new list items appear, both showing the payload as plain
//          readable text - no broken image, no code runs.
// Console: escaped: &lt;img src=x onerror="console.log('hacked')"&gt; &amp; run
//          did an img sneak in? false
//          last item reads: <img src=x onerror="console.log('hacked')"> & run
//          node-building needed no escaping at all: true

// ---- ANSWER ----
// Escape via textContent-then-innerHTML when you must build markup; build nodes with textContent when you can.
