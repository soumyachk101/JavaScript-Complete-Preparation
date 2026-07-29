/* =============================================================
   10-DOM / 02-selecting-elements / Q23
   ============================================================= */

// ---- QUESTION ----
// Which selector method should you choose in practice, and why?

// ---- EXPLANATION ----
// Simple rule:
// - One unique thing -> getElementById or querySelector("#id").
// - Multiple things -> querySelectorAll (static, has forEach -> predictable).
// - Need a live count -> getElementsByClassName / children.
// For beginners, defaulting to querySelector/querySelectorAll is good,
// since it shares syntax with CSS.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const submitButtonElement = document.querySelector("#submitButton");
  const allTaskNodeList = document.querySelectorAll(".task");
  const liveTaskCollection = document.getElementsByClassName("task");

  console.log("one thing ->", submitButtonElement.tagName);
  console.log("many things (static) ->", allTaskNodeList.length);
  console.log("live count ->", liveTaskCollection.length);

  document.getElementById("taskList").insertAdjacentHTML("beforeend", '<li class="task">Extra</li>');
  console.log("after adding, static:", allTaskNodeList.length, "| live:", liveTaskCollection.length);
}

// ---- OUTPUT ----
// Browser: an item named "Extra" gets added to the list.
// Console: one thing -> BUTTON
//          many things (static) -> 3
//          live count -> 3
//          after adding, static: 3 | live: 4

// ---- ANSWER ----
// Default to querySelector/querySelectorAll; use getElementsBy* when you need a live count.
