/* =============================================================
   10-DOM / 05-create-insert-remove / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you create a brand new element, and why is it not on the page yet?

// ---- EXPLANATION ----
// document.createElement("li") builds a real element, but it lives only in
// memory - it has no parent, so the browser renders it nowhere.
// This is a good thing: setting text, classes and attributes on a detached
// element is cheap, because the browser is not laying it out yet.
// Only an insertion call (appendChild, append, before, ...) puts it on the page.
// element.isConnected tells you whether it is actually in the document.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const freshListItem = document.createElement("li");
  freshListItem.textContent = "Created in memory, then inserted";
  freshListItem.className = "task";

  console.log("tag name:", freshListItem.tagName);
  console.log("parentNode before inserting:", freshListItem.parentNode);
  console.log("isConnected before inserting:", freshListItem.isConnected);

  const taskListElement = document.getElementById("taskList");
  console.log("items on the page before:", taskListElement.children.length);

  taskListElement.appendChild(freshListItem);

  console.log("isConnected after inserting:", freshListItem.isConnected);
  console.log("items on the page after:", taskListElement.children.length);
}

// ---- OUTPUT ----
// Browser: a fourth list item "Created in memory, then inserted" appears at the
//          bottom of the task list.
// Console: tag name: LI
//          parentNode before inserting: null
//          isConnected before inserting: false
//          items on the page before: 3
//          isConnected after inserting: true
//          items on the page after: 4

// ---- ANSWER ----
// createElement makes a detached element; it only appears once you insert it into the document.
