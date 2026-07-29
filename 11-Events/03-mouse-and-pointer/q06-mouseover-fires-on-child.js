/* =============================================================
   11-Events / 03-mouse-and-pointer / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does a parent "mouseover" handler fire again when the pointer moves from
// the parent onto one of its child elements?

// ---- EXPLANATION ----
// Moving onto a child is, to the browser, leaving the parent surface and
// entering the child. The child gets its own mouseover, and because mouseover
// bubbles, that event travels up and hits the parent listener a second time.
// Nothing is repeated by mistake, it is a different event with a different
// target. Compare event.target (where it started) with event.currentTarget
// (where the listener sits) to see this clearly.
// The trap: hover counters built on mouseover count children as new hovers.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const hoverParent = document.getElementById("hoverParent");
  const hoverChild = document.getElementById("hoverChild");
  let hoverCount = 0;

  hoverParent.addEventListener("mouseover", function (mouseEvent) {
    hoverCount = hoverCount + 1;
    console.log("hover", hoverCount, "target:", mouseEvent.target.id, "currentTarget:", mouseEvent.currentTarget.id);
  });

  // Step 1: the pointer arrives on the parent itself.
  hoverParent.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: 40, clientY: 12 }));

  // Step 2: the pointer slides onto the child, which bubbles up again.
  hoverChild.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: 40, clientY: 12 }));
}

// ---- OUTPUT ----
// Browser: moving from the parent box onto the child box logs two hover lines.
// Console: hover 1 target: hoverParent currentTarget: hoverParent
//          hover 2 target: hoverChild currentTarget: hoverParent

// ---- ANSWER ----
// Each child gets its own mouseover which bubbles to the parent, so a parent
// mouseover handler fires once per element entered, not once per box.
