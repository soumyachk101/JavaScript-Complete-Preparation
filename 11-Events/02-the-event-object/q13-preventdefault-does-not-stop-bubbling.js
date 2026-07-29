/* =============================================================
   11-Events / 02-the-event-object / Q13
   ============================================================= */

// ---- QUESTION ----
// Does preventDefault also stop the event from reaching parent elements?

// ---- EXPLANATION ----
// No. preventDefault only cancels the browser's built in reaction, such as
// following a link or submitting a form.
// The event keeps travelling up the tree and every parent listener still runs.
// Stopping that travel is a different job, done by stopPropagation.
// The trap is calling preventDefault expecting a parent handler to stay quiet,
// then being surprised when a modal closes or a row gets selected anyway.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const panelBox = document.getElementById("panelBox");
  const panelLink = document.getElementById("panelLink");

  panelLink.addEventListener("click", function (clickEvent) {
    clickEvent.preventDefault();
    console.log("link handler: default cancelled");
  });

  panelBox.addEventListener("click", function (clickEvent) {
    console.log("panel handler still ran, target:", clickEvent.target.id);
  });

  panelLink.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the link does not navigate, but the panel still reacts.
// Console: link handler: default cancelled
//          panel handler still ran, target: panelLink

// ---- ANSWER ----
// preventDefault cancels the default action only; use stopPropagation to stop bubbling.
