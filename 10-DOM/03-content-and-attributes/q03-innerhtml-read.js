/* =============================================================
   10-DOM / 03-content-and-attributes / Q03
   ============================================================= */

// ---- QUESTION ----
// What do you get when you read `element.innerHTML`?

// ---- EXPLANATION ----
// Reading innerHTML gives you the inner HTML markup as a STRING - tags included.
// It's useful for debugging or copying a template.
// Trap: this is the browser's normalized version - it may not exactly
// match what you wrote (quotes, self-closing tags).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  console.log("innerHTML type:", typeof taskListElement.innerHTML);
  console.log("innerHTML:", taskListElement.innerHTML.trim().slice(0, 60));
  console.log("textContent:", taskListElement.textContent.trim().slice(0, 60));
  console.log("does innerHTML have a tag?", taskListElement.innerHTML.includes("<li"));
}

// ---- OUTPUT ----
// Console: innerHTML type: string
//          innerHTML: <li class="task" data-id="1">Learn selectors</li>
//          textContent: Learn selectors
//          does innerHTML have a tag? true

// ---- ANSWER ----
// innerHTML gives the inner markup as a string (tags included), textContent gives only the text.
