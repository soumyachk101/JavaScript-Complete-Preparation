/* =============================================================
   10-DOM / 01-dom-introduction / Q16
   ============================================================= */

// ---- QUESTION ----
// What does it mean that `getElementsByClassName` returns a "live" collection?

// ---- BEKKHA (Bangla) ----
// Live mane: collection-ta DOM-er sathe connected thake. Notun matching
// element add korle collection nijei boro hoye jay - abar select korte hoy na.
// getElementsByClassName / getElementsByTagName / element.children -> live.
// Trap: live collection-er upor loop kore element add/remove korle
// infinite loop ba miss hoye jaoa item hoy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");
  console.log("Age koyta task:", taskItemCollection.length);

  const newTaskItem = document.createElement("li");
  newTaskItem.className = "task";
  newTaskItem.textContent = "Notun task";
  document.getElementById("taskList").appendChild(newTaskItem);

  console.log("Notun add-er por (abar select kori ni):", taskItemCollection.length);
}

// ---- OUTPUT ----
// Browser: list-e "Notun task" naame ekta item joma hobe.
// Console: Age koyta task: 3
//          Notun add-er por (abar select kori ni): 4

// ---- UTTOR (short answer) ----
// Live collection DOM bodlalei nijei update hoy - re-select lage na.
