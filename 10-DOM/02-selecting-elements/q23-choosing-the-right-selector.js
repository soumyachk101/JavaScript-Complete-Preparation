/* =============================================================
   10-DOM / 02-selecting-elements / Q23
   ============================================================= */

// ---- QUESTION ----
// Which selector method should you choose in practice, and why?

// ---- BEKKHA (Bangla) ----
// Simple niyom:
// - Ekta unique jinis -> getElementById ba querySelector("#id").
// - Onek jinis -> querySelectorAll (static, forEach ache -> predictable).
// - Live count dorkar -> getElementsByClassName / children.
// Beginner-der jonno querySelector/querySelectorAll-i default rakha bhalo,
// karon CSS-er sathe ek-i syntax.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const submitButtonElement = document.querySelector("#submitButton");
  const allTaskNodeList = document.querySelectorAll(".task");
  const liveTaskCollection = document.getElementsByClassName("task");

  console.log("Ekta jinis ->", submitButtonElement.tagName);
  console.log("Onek jinis (static) ->", allTaskNodeList.length);
  console.log("Live count ->", liveTaskCollection.length);

  document.getElementById("taskList").insertAdjacentHTML("beforeend", '<li class="task">Extra</li>');
  console.log("Add-er por static:", allTaskNodeList.length, "| live:", liveTaskCollection.length);
}

// ---- OUTPUT ----
// Browser: list-e "Extra" naame item joma hobe.
// Console: Ekta jinis -> BUTTON
//          Onek jinis (static) -> 3
//          Live count -> 3
//          Add-er por static: 3 | live: 4

// ---- UTTOR (short answer) ----
// Default querySelector/querySelectorAll; live count lagle getElementsBy* nao.
