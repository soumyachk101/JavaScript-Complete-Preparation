/* =============================================================
   10-DOM / 03-content-and-attributes / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `innerText` and `textContent`?

// ---- BEKKHA (Bangla) ----
// textContent -> raw text, CSS-er poroa kore na, hidden element-er text-o dey,
// ar druto.
// innerText -> "jemon dekhachhe temon" text, display:none element skip kore,
// extra space collapse kore, kintu layout calculate kore tai slow.
// Niyom: 99% khetre textContent nao.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const hiddenPanelElement = document.getElementById("panel-about");
  console.log("Hidden panel textContent:", JSON.stringify(hiddenPanelElement.textContent));
  console.log("Hidden panel innerText:", JSON.stringify(hiddenPanelElement.innerText));

  const taskListElement = document.getElementById("taskList");
  console.log("List textContent:", JSON.stringify(taskListElement.textContent.slice(0, 25)));
  console.log("List innerText:", JSON.stringify(taskListElement.innerText.slice(0, 25)));
}

// ---- OUTPUT ----
// Console: Hidden panel textContent: "About panel"
//          Hidden panel innerText: ""            (hidden bole khali)
//          List textContent: "\n    Learn selectors\n  "  (raw whitespace soho)
//          List innerText: "Learn selectors\nLear..."     (porishkar, line break soho)

// ---- UTTOR (short answer) ----
// textContent raw ar druto; innerText dekha-jaoa text dey kintu slow.
