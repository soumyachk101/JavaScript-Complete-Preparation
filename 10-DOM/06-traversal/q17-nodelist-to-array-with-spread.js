/* =============================================================
   10-DOM / 06-traversal / Q17
   ============================================================= */

// ---- QUESTION ----
// Does a NodeList need converting too, given that it already has `forEach`?

// ---- EXPLANATION ----
// A NodeList (what querySelectorAll returns) is the friendlier cousin: it does
// have forEach built in, so a simple loop needs no conversion at all.
// But it still has no map, filter, reduce, sort or find.
// The spread operator [...nodeList] converts it in one short expression -
// exactly the same result as Array.from, just shorter to type.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskNodeList = document.querySelectorAll("#taskList > li");

  console.log("has forEach?", typeof taskNodeList.forEach);
  console.log("has map?", typeof taskNodeList.map);

  taskNodeList.forEach(function (taskItem, itemIndex) {
    console.log("forEach works:", itemIndex, taskItem.textContent.trim().split("\n")[0]);
  });

  const taskArray = [...taskNodeList];
  const shortLabels = taskArray.map(function (taskItem) {
    return taskItem.textContent.trim().split("\n")[0];
  });
  console.log("mapped labels:", shortLabels.join(" | "));
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: has forEach? function
//          has map? undefined
//          forEach works: 0 Buy milk
//          forEach works: 1 Write notes
//          forEach works: 2 Call the plumber
//          mapped labels: Buy milk | Write notes | Call the plumber

// ---- ANSWER ----
// A NodeList has forEach but nothing else; spread it with [...nodeList] when you
// need map, filter or sort.
