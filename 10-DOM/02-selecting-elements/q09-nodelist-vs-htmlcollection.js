/* =============================================================
   10-DOM / 02-selecting-elements / Q09
   ============================================================= */

// ---- QUESTION ----
// What are the practical differences between a NodeList and an HTMLCollection?

// ---- EXPLANATION ----
// HTMLCollection: comes from getElementsBy*, is LIVE, has no forEach.
// NodeList (from querySelectorAll): STATIC, has forEach.
// Neither is an array - you need to convert to use map/filter.
// Rule of thumb: "querySelectorAll = a photo, getElementsBy* = a live video".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const liveCollection = document.getElementsByClassName("task");
  const staticNodeList = document.querySelectorAll(".task");

  console.log("Before -> live:", liveCollection.length, "| static:", staticNodeList.length);

  const extraTaskItem = document.createElement("li");
  extraTaskItem.className = "task";
  extraTaskItem.textContent = "New task";
  document.getElementById("taskList").appendChild(extraTaskItem);

  console.log("After -> live:", liveCollection.length, "| static:", staticNodeList.length);
  console.log("forEach -> collection:", typeof liveCollection.forEach, "| nodelist:", typeof staticNodeList.forEach);
}

// ---- OUTPUT ----
// Browser: "New task" gets added to the list.
// Console: Before -> live: 3 | static: 3
//          After -> live: 4 | static: 3
//          forEach -> collection: undefined | nodelist: function

// ---- ANSWER ----
// An HTMLCollection is live but has no forEach; a NodeList is static but has forEach.
