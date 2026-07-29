/* =============================================================
   10-DOM / 07-events-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// Why do you pair event delegation with `closest()`?

// ---- EXPLANATION ----
// event.target is the DEEPEST element clicked - if the button holds an icon
// or a span, target is that inner node, and a plain className check fails.
// closest(selector) walks up from target and returns the first matching
// ancestor (or the element itself), so you always land on the real row.
// It returns null when nothing matches, which doubles as your "ignore this
// click" guard.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.addEventListener("click", function (clickEvent) {
    const clickedButton = clickEvent.target.closest(".delete-button");
    if (clickedButton === null) return;

    const currentListItem = clickedButton.closest(".task");
    console.log("Deepest target was:", clickEvent.target.tagName);
    console.log("Button found by closest:", clickedButton.dataset.taskId);
    console.log("Row text:", currentListItem.textContent.trim());
    currentListItem.remove();
  });

  taskListElement.querySelector(".delete-button .button-label").click();
}

// ---- OUTPUT ----
// Browser: the clicked row disappears from the list, even when the icon inside the button was hit.
// Console: Deepest target was: SPAN
//          Button found by closest: t1
//          Row text: Write the notes Delete

// ---- ANSWER ----
// closest() climbs from the deepest clicked node to the element you actually care about.
