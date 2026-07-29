/* =============================================================
   10-DOM / 07-events-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// What are click, dblclick, and how does mouseenter differ from mouseover?

// ---- EXPLANATION ----
// click fires on press-and-release; dblclick fires after two quick clicks,
// and the two click events still fire first.
// mouseover bubbles and fires again every time the pointer crosses into a
// CHILD element, so a box full of children floods you with events.
// mouseenter does not bubble and fires once when the pointer enters the box,
// which is what you almost always want for hover effects.
// mouseleave / mouseout are the matching pair on the way out.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function (clickEvent) {
    console.log("click at x:", clickEvent.clientX, "button:", clickEvent.button);
  });
  actionButton.addEventListener("dblclick", function () {
    console.log("dblclick - fired after the two clicks.");
  });

  outerBox.addEventListener("mouseenter", function () {
    console.log("mouseenter on outerBox - once, no matter how many children.");
  });
  outerBox.addEventListener("mouseover", function (mouseEvent) {
    console.log("mouseover, now over:", mouseEvent.target.id || mouseEvent.target.tagName);
  });

  actionButton.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: moving over the outer box logs one mouseenter but a mouseover per child.
// Console: dblclick - fired after the two clicks.

// ---- ANSWER ----
// mouseenter fires once and does not bubble; mouseover bubbles and refires for every child.
