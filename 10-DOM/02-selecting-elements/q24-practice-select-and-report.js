/* =============================================================
   10-DOM / 02-selecting-elements / Q24
   ============================================================= */

// ---- QUESTION ----
// PRACTICE: Select every task item, number them, and show the total inside #outputBox.

// ---- BEKKHA (Bangla) ----
// Ekhane sob mile jacche: querySelectorAll -> forEach -> textContent bodlano
// -> count report kora.
// Numbering-e forEach-er second parameter (index) use korchi, alada counter
// variable lage na.
// Trap: index 0 theke shuru, tai display-te index + 1 dite hoy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskItemNodeList = document.querySelectorAll("#taskList .task");

  taskItemNodeList.forEach(function (taskItemElement, itemIndex) {
    taskItemElement.textContent = (itemIndex + 1) + ". " + taskItemElement.textContent;
  });

  const outputBoxElement = document.getElementById("outputBox");
  outputBoxElement.textContent = "Total task: " + taskItemNodeList.length;

  console.log("Number kora holo, total:", taskItemNodeList.length);
  console.log("Sesh item ekhon:", taskItemNodeList[taskItemNodeList.length - 1].textContent);
}

// ---- OUTPUT ----
// Browser: list dekhabe -
//          1. Learn selectors
//          2. Learn events
//          3. Build a todo app
//          #outputBox-e "Total task: 3"
// Console: Number kora holo, total: 3
//          Sesh item ekhon: 3. Build a todo app

// ---- UTTOR (short answer) ----
// querySelectorAll + forEach(el, index) diye number boshao, length diye total dekhao.
