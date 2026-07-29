/* =============================================================
   10-DOM / 02-selecting-elements / Q08
   ============================================================= */

// ---- QUESTION ----
// What does `querySelectorAll` return, and how do you loop over it?

// ---- EXPLANATION ----
// querySelectorAll gives a STATIC NodeList - all matching elements.
// A NodeList HAS forEach (an HTMLCollection doesn't), so a direct loop
// works. But it doesn't have map/filter - convert with Array.from if needed.
// If nothing matches, it's an empty NodeList (length 0), not null.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskNodeList = document.querySelectorAll("#taskList .task");

  console.log("How many:", taskNodeList.length);
  console.log("What kind of thing:", taskNodeList.constructor.name);
  console.log("does forEach exist?", typeof taskNodeList.forEach);
  console.log("does map exist?", typeof taskNodeList.map);

  taskNodeList.forEach(function (taskItemElement, itemIndex) {
    console.log(itemIndex + 1, taskItemElement.textContent);
  });
}

// ---- OUTPUT ----
// Console: How many: 3
//          What kind of thing: NodeList
//          does forEach exist? function
//          does map exist? undefined
//          1 Learn selectors
//          2 Learn events
//          3 Build a todo app

// ---- ANSWER ----
// It gives a static NodeList; forEach works directly, map needs converting to an array first.
