/* =============================================================
   11-Events / 03-mouse-and-pointer / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between "mouseenter" and "mouseover"?

// ---- EXPLANATION ----
// Both fire when the pointer arrives over an element, but mouseover bubbles
// and mouseenter does not. A mouseover that starts on a child travels up to
// the parent, so a parent listener sees it. A mouseenter on a child never
// reaches the parent listener at all.
// The trap: using mouseover for hover styling on a container makes the handler
// fire again for every child the pointer touches. Use mouseenter when you mean
// "the pointer arrived in this box, as a whole".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const hoverParent = document.getElementById("hoverParent");
  const hoverChild = document.getElementById("hoverChild");

  hoverParent.addEventListener("mouseover", function (mouseEvent) {
    console.log("parent saw mouseover from:", mouseEvent.target.id);
  });

  hoverParent.addEventListener("mouseenter", function (mouseEvent) {
    console.log("parent saw mouseenter from:", mouseEvent.target.id);
  });

  // mouseover bubbles, so the parent listener runs.
  hoverChild.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: 40, clientY: 12 }));

  // mouseenter does not bubble, so the parent listener stays silent.
  hoverChild.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false, clientX: 40, clientY: 12 }));

  console.log("done, only one parent line above");
}

// ---- OUTPUT ----
// Browser: moving the mouse over the child box logs the mouseover line only.
// Console: parent saw mouseover from: hoverChild
//          done, only one parent line above

// ---- ANSWER ----
// mouseover bubbles up from children, mouseenter does not, so mouseenter is
// the right choice for "pointer entered this container".
