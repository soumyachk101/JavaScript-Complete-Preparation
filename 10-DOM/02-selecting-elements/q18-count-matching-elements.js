/* =============================================================
   10-DOM / 02-selecting-elements / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you count how many elements match a selector, and check if any match at all?

// ---- BEKKHA (Bangla) ----
// Count chaile: document.querySelectorAll(sel).length.
// Sudhu "ache ki nei" janle: document.querySelector(sel) !== null - eta
// druto, karon prothom match peleite thame.
// Trap: sudhu existence check-er jonno querySelectorAll use kora nosto -
// puro page scan hoy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskCount = document.querySelectorAll(".task").length;
  console.log("Task koyta:", taskCount);

  const hasAnyTask = document.querySelector(".task") !== null;
  console.log("Kono task ache?", hasAnyTask);

  const hasDoneTask = document.querySelector(".task.done") !== null;
  console.log("Kono done task ache?", hasDoneTask);

  const emptyMessage = taskCount === 0 ? "Kono kaj nei" : taskCount + " ta kaj baki";
  document.getElementById("outputBox").textContent = emptyMessage;
}

// ---- OUTPUT ----
// Browser: #outputBox-e dekhabe "3 ta kaj baki".
// Console: Task koyta: 3
//          Kono task ache? true
//          Kono done task ache? false

// ---- UTTOR (short answer) ----
// Count-er jonno querySelectorAll(...).length, sudhu check-er jonno
// querySelector !== null.
