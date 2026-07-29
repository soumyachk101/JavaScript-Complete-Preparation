/* =============================================================
   10-DOM / 02-selecting-elements / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you select all elements of a given tag name, like every <li>?

// ---- EXPLANATION ----
// document.getElementsByTagName("li") gives every <li>, as a live HTMLCollection.
// Using "*" gives EVERY element on the page - useful for counting elements.
// It can also be called on an element: someElement.getElementsByTagName("li")
// -> then it only searches inside that element.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const allListItemCollection = document.getElementsByTagName("li");
  console.log("Number of li on the page:", allListItemCollection.length);

  const allButtonCollection = document.getElementsByTagName("button");
  console.log("Number of buttons:", allButtonCollection.length);

  const everyElementCollection = document.getElementsByTagName("*");
  console.log("All elements:", everyElementCollection.length);

  console.log("First button's text:", allButtonCollection[0].textContent);
}

// ---- OUTPUT ----
// Console: Number of li on the page: 3
//          Number of buttons: 9
//          All elements: around 62
//          First button's text: Add task

// ---- ANSWER ----
// getElementsByTagName("li") gives a live collection of every element of that tag.
