/* =============================================================
   11-Events / 03-mouse-and-pointer / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you detect that Ctrl, Shift, Alt or the Command key was held during a
// mouse click?

// ---- EXPLANATION ----
// Every mouse event carries four boolean flags: ctrlKey, shiftKey, altKey and
// metaKey. metaKey is Command on a Mac and the Windows key elsewhere.
// This is how file lists implement shift click to select a range and ctrl click
// to toggle one item.
// The trap: checking only ctrlKey makes the feature unusable on a Mac, where
// users press Command. Accept ctrlKey or metaKey together. Also remember that
// Ctrl plus click on a Mac is delivered as a right click, not a left click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const buttonReport = document.getElementById("buttonReport");

  buttonReport.addEventListener("click", function (clickEvent) {
    const heldKeys = [];
    if (clickEvent.ctrlKey) { heldKeys.push("ctrl"); }
    if (clickEvent.shiftKey) { heldKeys.push("shift"); }
    if (clickEvent.altKey) { heldKeys.push("alt"); }
    if (clickEvent.metaKey) { heldKeys.push("meta"); }

    const isToggleSelect = clickEvent.ctrlKey || clickEvent.metaKey;
    console.log("modifiers:", heldKeys.length === 0 ? "none" : heldKeys.join(" + "), "| toggle select:", isToggleSelect);
  });

  buttonReport.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12 }));
  buttonReport.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12, shiftKey: true }));
  buttonReport.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12, ctrlKey: true, altKey: true }));
  buttonReport.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 40, clientY: 12, metaKey: true }));
}

// ---- OUTPUT ----
// Browser: holding a modifier while clicking the button report box logs it.
// Console: modifiers: none | toggle select: false
//          modifiers: shift | toggle select: false
//          modifiers: ctrl + alt | toggle select: true
//          modifiers: meta | toggle select: true

// ---- ANSWER ----
// ctrlKey, shiftKey, altKey and metaKey ride along on every mouse event, and
// cross platform code should treat ctrlKey or metaKey as the same intent.
