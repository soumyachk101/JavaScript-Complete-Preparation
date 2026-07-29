/* =============================================================
   10-DOM / 02-selecting-elements / Q04
   ============================================================= */

// ---- QUESTION ----
// Why can't you call `.map()` or `.filter()` on the result of `getElementsByClassName`?

// ---- BEKKHA (Bangla) ----
// HTMLCollection ekta "array-like" object - length ar index ache, kintu
// Array.prototype-er method (map, filter, forEach) nei.
// Tai age Array.from() ba spread diye real array banate hoy.
// Trap: forEach-o nei ekhane (NodeList-e ache, HTMLCollection-e nei).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");

  console.log("Array?", Array.isArray(taskItemCollection));
  console.log("map ache?", typeof taskItemCollection.map);
  console.log("forEach ache?", typeof taskItemCollection.forEach);

  const taskTextArray = Array.from(taskItemCollection).map(function (taskItemElement) {
    return taskItemElement.textContent;
  });
  console.log("Convert korar por map cholche:", taskTextArray);
}

// ---- OUTPUT ----
// Console: Array? false
//          map ache? undefined
//          forEach ache? undefined
//          Convert korar por map cholche: [ 'Learn selectors', 'Learn events', 'Build a todo app' ]

// ---- UTTOR (short answer) ----
// HTMLCollection array-like matro - array method pete Array.from() koro.
