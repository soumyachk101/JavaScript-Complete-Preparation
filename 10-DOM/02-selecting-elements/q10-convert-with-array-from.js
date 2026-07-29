/* =============================================================
   10-DOM / 02-selecting-elements / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you convert a NodeList or HTMLCollection into a real array with `Array.from`?

// ---- BEKKHA (Bangla) ----
// Array.from(collection) ekta notun real array dey - tokhon map, filter,
// sort, reduce sob paoa jay.
// Bonus: Array.from-er second argument ekta map function - ek step-e
// text ba value ber kore ana jay.
// Trap: convert korar por eta ar live noy, sudhu snapshot.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");

  const taskElementArray = Array.from(taskItemCollection);
  console.log("Ekhon array?", Array.isArray(taskElementArray));

  const taskTextArray = Array.from(taskItemCollection, function (taskItemElement) {
    return taskItemElement.textContent;
  });
  console.log("Text gulo:", taskTextArray);

  const longTaskArray = taskTextArray.filter(function (taskText) {
    return taskText.length > 12;
  });
  console.log("12 char-er beshi:", longTaskArray);
}

// ---- OUTPUT ----
// Console: Ekhon array? true
//          Text gulo: [ 'Learn selectors', 'Learn events', 'Build a todo app' ]
//          12 char-er beshi: [ 'Learn selectors', 'Build a todo app' ]

// ---- UTTOR (short answer) ----
// Array.from(collection) real array dey; second argument diye ek sathe map-o hoy.
