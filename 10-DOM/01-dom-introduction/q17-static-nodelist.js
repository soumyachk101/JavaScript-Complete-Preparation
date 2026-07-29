/* =============================================================
   10-DOM / 01-dom-introduction / Q17
   ============================================================= */

// ---- QUESTION ----
// Why is the NodeList from `querySelectorAll` called "static"?

// ---- BEKKHA (Bangla) ----
// querySelectorAll ekta snapshot dey - je muhurte call korecho, sei
// muhurter matching element gulo dhore rakhe.
// Por-e notun element add korle sei NodeList boro hoy na.
// Trap: list re-render korar por purano NodeList dhore kaj korle
// tumi purano (detached) element-er sathe kaj korcho.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskItemSnapshot = document.querySelectorAll(".task");
  console.log("Snapshot-e koyta:", taskItemSnapshot.length);

  const newTaskItem = document.createElement("li");
  newTaskItem.className = "task";
  newTaskItem.textContent = "Aro ekta task";
  document.getElementById("taskList").appendChild(newTaskItem);

  console.log("Add-er por purano snapshot:", taskItemSnapshot.length);
  console.log("Notun kore select korle:", document.querySelectorAll(".task").length);
}

// ---- OUTPUT ----
// Browser: list-e "Aro ekta task" joma hobe.
// Console: Snapshot-e koyta: 3
//          Add-er por purano snapshot: 3
//          Notun kore select korle: 4

// ---- UTTOR (short answer) ----
// querySelectorAll snapshot dey - por-er DOM change tate dhora pore na.
