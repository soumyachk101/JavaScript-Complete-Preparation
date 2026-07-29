/* =============================================================
   10-DOM / 04-styles-and-classes / Q21
   ============================================================= */

// ---- QUESTION ----
// When should you reach for element.style, and when for a CSS class?

// ---- EXPLANATION ----
// Use a CLASS for anything with a name: selected, hidden, over-budget, dark
// theme. The look lives in CSS, one class swaps many properties at once, and
// removing the class restores the original styling perfectly.
// Use element.style only for a value you cannot know in advance - a percentage
// computed from data, a drag position, a colour from an API.
// Rule of thumb: state -> class, measured number -> inline style.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const guidanceBoxElement = document.getElementById("guidanceBox");
  const progressBarElement = document.getElementById("progressBar");

  const isTaskSelected = true;
  guidanceBoxElement.classList.toggle("highlight", isTaskSelected);
  console.log("named state -> class:", guidanceBoxElement.className);

  const completedCount = 16;
  const totalCount = 25;
  const completedPercent = Math.round((completedCount / totalCount) * 100);
  progressBarElement.style.width = completedPercent + "%";
  console.log("runtime number -> inline style:", progressBarElement.style.width);

  guidanceBoxElement.classList.remove("highlight");
  console.log("removing the class restores everything:", guidanceBoxElement.className);
}

// ---- OUTPUT ----
// Browser: the guidance box highlights then clears, and the progress bar fills to 64 percent.
// Console: named state -> class: box highlight
//          runtime number -> inline style: 64%
//          removing the class restores everything: box

// ---- ANSWER ----
// Named states belong in a class; only values computed at runtime belong in element.style.
