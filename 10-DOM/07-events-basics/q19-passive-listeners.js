/* =============================================================
   10-DOM / 07-events-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// What is a passive listener and why does it help on scroll and touch?

// ---- EXPLANATION ----
// For scroll, wheel and touchmove the browser must wait to see whether your
// handler calls preventDefault before it is allowed to move the page, and
// that wait shows up as scroll jank.
// { passive: true } is a promise that you will NOT call preventDefault, so
// the browser scrolls immediately and runs your handler alongside.
// Calling preventDefault inside a passive listener is ignored and logs a
// console warning. Browsers already default touchstart/touchmove on the
// document to passive.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const scrollBox = document.getElementById("scrollBox");

  scrollBox.addEventListener("scroll", function (scrollEvent) {
    console.log("Scrolled to:", scrollEvent.currentTarget.scrollTop, "- handler did not block the scroll.");
  }, { passive: true });

  scrollBox.addEventListener("touchmove", function () {
    console.log("Touch move, also passive.");
  }, { passive: true });

  console.log("Passive listeners attached. Try scrolling the box.");
  scrollBox.dispatchEvent(new Event("scroll"));
}

// ---- OUTPUT ----
// Browser: the scroll box scrolls smoothly and logs its scrollTop as you go.
// Console: Passive listeners attached. Try scrolling the box.
//          Scrolled to: 0 - handler did not block the scroll.

// ---- ANSWER ----
// { passive: true } promises no preventDefault, letting the browser scroll without waiting for your handler.
