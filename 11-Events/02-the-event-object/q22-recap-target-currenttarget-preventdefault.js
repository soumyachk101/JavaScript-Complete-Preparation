/* =============================================================
   11-Events / 02-the-event-object / Q22
   ============================================================= */

// ---- QUESTION ----
// Can you put target, currentTarget and preventDefault together in one handler?

// ---- EXPLANATION ----
// One listener on a container receives clicks from everything inside it.
// currentTarget is always that container, target is the exact element hit,
// and closest lets you walk up from the target to the interesting ancestor.
// When that ancestor is a link, preventDefault cancels the navigation, and
// defaultPrevented confirms it took effect.
// The trap is reading properties off target directly when the click can land
// on a nested span; go through closest first.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const recapBox = document.getElementById("recapBox");
  const recapLabel = document.querySelector("#recapLink .link-label");

  recapBox.addEventListener("click", function (clickEvent) {
    console.log("type:", clickEvent.type);
    console.log("target:", clickEvent.target.tagName);
    console.log("currentTarget:", clickEvent.currentTarget.id);

    const clickedLink = clickEvent.target.closest("a");
    if (clickedLink) {
      clickEvent.preventDefault();
      console.log("link id:", clickedLink.id);
      console.log("defaultPrevented:", clickEvent.defaultPrevented);
    }
  });

  recapLabel.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: clicking the recap link logs the details and does not navigate.
// Console: type: click
//          target: SPAN
//          currentTarget: recapBox
//          link id: recapLink
//          defaultPrevented: true

// ---- ANSWER ----
// target is what was hit, currentTarget is what listens, and preventDefault kills the default.
