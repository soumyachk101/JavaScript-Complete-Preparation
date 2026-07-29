/* =============================================================
   10-DOM / 02-selecting-elements / Q04
   ============================================================= */

// ---- QUESTION ----
// Why can't you call `.map()` or `.filter()` on the result of `getElementsByClassName`?

// ---- EXPLANATION ----
// An HTMLCollection is an "array-like" object - it has length and index,
// but not the Array.prototype methods (map, filter, forEach).
// So you need to build a real array with Array.from() or spread first.
// Trap: forEach isn't here either (it exists on NodeList, not on HTMLCollection).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");

  console.log("Is it an array?", Array.isArray(taskItemCollection));
  console.log("does map exist?", typeof taskItemCollection.map);
  console.log("does forEach exist?", typeof taskItemCollection.forEach);

  const taskTextArray = Array.from(taskItemCollection).map(function (taskItemElement) {
    return taskItemElement.textContent;
  });
  console.log("map works after converting:", taskTextArray);
}

// ---- OUTPUT ----
// Console: Is it an array? false
//          does map exist? undefined
//          does forEach exist? undefined
//          map works after converting: [ 'Learn selectors', 'Learn events', 'Build a todo app' ]

// ---- ANSWER ----
// An HTMLCollection is only array-like - use Array.from() to get array methods.
