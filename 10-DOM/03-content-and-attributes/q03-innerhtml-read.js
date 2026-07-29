/* =============================================================
   10-DOM / 03-content-and-attributes / Q03
   ============================================================= */

// ---- QUESTION ----
// What do you get when you read `element.innerHTML`?

// ---- BEKKHA (Bangla) ----
// innerHTML porhle bhitorer HTML markup-ta STRING hishebe pao - tag soho.
// Debug korte ba template copy korte kaje lage.
// Trap: eta browser-er normalize kora version - tomar likha HTML-er sathe
// hubohu na-o milte pare (quote, self-closing tag).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskListElement = document.getElementById("taskList");

  console.log("innerHTML type:", typeof taskListElement.innerHTML);
  console.log("innerHTML:", taskListElement.innerHTML.trim().slice(0, 60));
  console.log("textContent:", taskListElement.textContent.trim().slice(0, 60));
  console.log("innerHTML-e tag ache?", taskListElement.innerHTML.includes("<li"));
}

// ---- OUTPUT ----
// Console: innerHTML type: string
//          innerHTML: <li class="task" data-id="1">Learn selectors</li>
//          textContent: Learn selectors
//          innerHTML-e tag ache? true

// ---- UTTOR (short answer) ----
// innerHTML bhitorer markup string dey (tag soho), textContent sudhu text dey.
