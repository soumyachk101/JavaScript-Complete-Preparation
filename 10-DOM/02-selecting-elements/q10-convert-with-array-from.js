/* =============================================================
   10-DOM / 02-selecting-elements / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you convert a NodeList or HTMLCollection into a real array with `Array.from`?

// ---- EXPLANATION ----
// Array.from(collection) gives a new real array - then map, filter, sort,
// reduce all become available.
// Bonus: Array.from's second argument is a map function - you can extract
// text or values in one step.
// Trap: after converting, it's no longer live, just a snapshot.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");

  const taskElementArray = Array.from(taskItemCollection);
  console.log("Is it an array now?", Array.isArray(taskElementArray));

  const taskTextArray = Array.from(taskItemCollection, function (taskItemElement) {
    return taskItemElement.textContent;
  });
  console.log("The texts:", taskTextArray);

  const longTaskArray = taskTextArray.filter(function (taskText) {
    return taskText.length > 12;
  });
  console.log("Longer than 12 chars:", longTaskArray);
}

// ---- OUTPUT ----
// Console: Is it an array now? true
//          The texts: [ 'Learn selectors', 'Learn events', 'Build a todo app' ]
//          Longer than 12 chars: [ 'Learn selectors', 'Build a todo app' ]

// ---- ANSWER ----
// Array.from(collection) gives a real array; the second argument lets you map at the same time.
