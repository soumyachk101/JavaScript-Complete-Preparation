/* =============================================================
   10-DOM / 02-selecting-elements / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you select specific items from a list, such as every second item?

// ---- BEKKHA (Bangla) ----
// CSS pseudo-class querySelectorAll-e chole: li:nth-child(2n) mane 2nd,
// 4th, ... item.
// Alternative: sob select kore JS-e filter kora - index diye.
// Kon-ta bhalo? Simple pattern hole CSS selector chhoto ar druto;
// complex logic (jemon text match) hole JS filter.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const evenTaskList = document.querySelectorAll("#taskList li:nth-child(2n)");
  console.log("Even position-er item:", evenTaskList.length);
  evenTaskList.forEach(function (taskItemElement) {
    taskItemElement.style.background = "#eef";
  });

  const allTaskArray = [...document.querySelectorAll("#taskList li")];
  const learnTaskArray = allTaskArray.filter(function (taskItemElement) {
    return taskItemElement.textContent.includes("Learn");
  });
  console.log("'Learn' wala item:", learnTaskArray.length);
}

// ---- OUTPUT ----
// Browser: 2nd list item-er background halka neel hobe.
// Console: Even position-er item: 1
//          'Learn' wala item: 2

// ---- UTTOR (short answer) ----
// Position-er kaj CSS pseudo-class-e (:nth-child), content-er kaj JS filter-e.
