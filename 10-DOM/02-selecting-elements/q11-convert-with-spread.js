/* =============================================================
   10-DOM / 02-selecting-elements / Q11
   ============================================================= */

// ---- QUESTION ----
// How can the spread operator `[...]` convert a DOM collection to an array?

// ---- EXPLANATION ----
// [...nodeList] is shorter than Array.from and easier to read.
// Both work because NodeList and HTMLCollection are both iterable.
// When is Array.from better? When you want to pass a map function at the
// same time, or when the thing isn't iterable (it only has length).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const buttonNodeList = document.querySelectorAll("button");
  const buttonArray = [...buttonNodeList];

  console.log("Is it an array?", Array.isArray(buttonArray));
  console.log("Number of buttons:", buttonArray.length);

  const buttonLabelArray = buttonArray.map(function (buttonElement) {
    return buttonElement.textContent.trim();
  });
  console.log("The labels:", buttonLabelArray);

  const sortedLabelArray = [...buttonLabelArray].sort();
  console.log("Sorted:", sortedLabelArray);
}

// ---- OUTPUT ----
// Console: Is it an array? true
//          Number of buttons: 9
//          The labels: [ 'Add task', 'Click me', 'Submit', '-', '+', ... ]
//          Sorted: [ '+', '-', 'Add task', ... ]

// ---- ANSWER ----
// [...collection] is the shortest way to build a real array - it just needs to be iterable.
