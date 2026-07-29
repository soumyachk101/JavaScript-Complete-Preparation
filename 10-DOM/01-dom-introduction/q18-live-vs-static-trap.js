/* =============================================================
   10-DOM / 01-dom-introduction / Q18
   ============================================================= */

// ---- QUESTION ----
// What bug can a live HTMLCollection cause inside a loop that removes elements?

// ---- BEKKHA (Bangla) ----
// Live collection theke element remove korle collection-er length
// sathe sathe komey jay, kintu loop-er index barte thake -> kichu item
// skip hoye jay.
// Fix: array-te convert kore nao ([...collection]), ba pichon theke loop koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskListElement = document.getElementById("taskList");
  const liveTaskCollection = taskListElement.getElementsByClassName("task");

  console.log("Shurute:", liveTaskCollection.length);

  const safeTaskArray = Array.from(liveTaskCollection);
  safeTaskArray.forEach(function (taskItemElement) {
    taskItemElement.remove();
  });

  console.log("Array-te convert kore delete korar por:", liveTaskCollection.length);
  console.log("Live collection-e siddha loop korle kichu item beche jeto.");
}

// ---- OUTPUT ----
// Browser: task list puro fanka hoye jabe.
// Console: Shurute: 3
//          Array-te convert kore delete korar por: 0
//          Live collection-e siddha loop korle kichu item beche jeto.

// ---- UTTOR (short answer) ----
// Live collection-e loop kore delete korle index skip hoy - age Array.from
// kore nao.
