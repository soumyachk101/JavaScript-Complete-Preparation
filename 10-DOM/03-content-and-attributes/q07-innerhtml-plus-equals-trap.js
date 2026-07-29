/* =============================================================
   10-DOM / 03-content-and-attributes / Q07
   ============================================================= */

// ---- QUESTION ----
// Why is `element.innerHTML += "..."` a bad way to add content?

// ---- EXPLANATION ----
// "+=" means: read everything -> join the strings -> ERASE the entire
// inside and rebuild it. As a result:
// 1) every old element's event listeners and state (like a typed input
//    value) are lost,
// 2) it's very slow on a large list.
// Fix: use insertAdjacentHTML("beforeend", ...) or appendChild.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const firstTaskElement = taskListElement.querySelector(".task");

  firstTaskElement.addEventListener("click", function () {
    console.log("The listener is still alive");
  });

  taskListElement.innerHTML += "<li class='task'>Added with +=</li>";
  const firstTaskAfterRebuild = taskListElement.querySelector(".task");

  console.log("Is it the same element?", firstTaskElement === firstTaskAfterRebuild);
  console.log("Is the old element still on the page?", document.contains(firstTaskElement));

  taskListElement.insertAdjacentHTML("beforeend", "<li class='task'>Added safely</li>");
  console.log("insertAdjacentHTML doesn't break anything.");
}

// ---- OUTPUT ----
// Browser: two items, "Added with +=" and "Added safely", get added to the list.
//          Clicking the first item shows nothing in the console (the listener is dead).
// Console: Is it the same element? false
//          Is the old element still on the page? false
//          insertAdjacentHTML doesn't break anything.

// ---- ANSWER ----
// "+=" rebuilds the entire inside - killing listeners and being slow; use insertAdjacentHTML instead.
