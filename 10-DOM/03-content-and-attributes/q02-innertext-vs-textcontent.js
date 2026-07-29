/* =============================================================
   10-DOM / 03-content-and-attributes / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `innerText` and `textContent`?

// ---- EXPLANATION ----
// textContent -> raw text, doesn't care about CSS, includes hidden
// element's text too, and it's fast.
// innerText -> "as it appears visually" text, skips display:none elements,
// collapses extra whitespace, but calculates layout so it's slow.
// Rule: use textContent in 99% of cases.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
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
//          Hidden panel innerText: ""            (empty, since it's hidden)
//          List textContent: "\n    Learn selectors\n  "  (with raw whitespace)
//          List innerText: "Learn selectors\nLear..."     (clean, with line breaks)

// ---- ANSWER ----
// textContent is raw and fast; innerText gives the visible text but is slower.
