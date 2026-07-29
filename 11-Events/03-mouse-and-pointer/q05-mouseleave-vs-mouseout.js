/* =============================================================
   11-Events / 03-mouse-and-pointer / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the difference between "mouseleave" and "mouseout"?

// ---- EXPLANATION ----
// They are the exit twins of mouseenter and mouseover. mouseout bubbles, so a
// parent hears it every time the pointer leaves any descendant, even when the
// pointer is still inside the parent. mouseleave does not bubble and only
// fires when the pointer truly leaves the parent and all of its children.
// The trap: a dropdown built on mouseout closes itself the moment the pointer
// slides from the container onto one of its own menu items.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const hoverParent = document.getElementById("hoverParent");
  const hoverChild = document.getElementById("hoverChild");

  hoverParent.addEventListener("mouseout", function (mouseEvent) {
    console.log("parent saw mouseout from:", mouseEvent.target.id);
  });

  hoverParent.addEventListener("mouseleave", function (mouseEvent) {
    console.log("parent saw mouseleave from:", mouseEvent.target.id);
  });

  // Leaving the child bubbles a mouseout up to the parent.
  hoverChild.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, clientX: 40, clientY: 12 }));

  // Leaving the child does not produce a parent mouseleave.
  hoverChild.dispatchEvent(new MouseEvent("mouseleave", { bubbles: false, clientX: 40, clientY: 12 }));

  // Only really leaving the parent fires the parent mouseleave.
  hoverParent.dispatchEvent(new MouseEvent("mouseleave", { bubbles: false, clientX: 400, clientY: 400 }));
}

// ---- OUTPUT ----
// Browser: sliding off the child logs mouseout, leaving the whole box logs mouseleave.
// Console: parent saw mouseout from: hoverChild
//          parent saw mouseleave from: hoverParent

// ---- ANSWER ----
// mouseout bubbles and fires for every child exit, mouseleave fires once when
// the pointer really leaves the element and its whole subtree.
