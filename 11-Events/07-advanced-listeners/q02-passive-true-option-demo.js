/* =============================================================
   11-Events / 07-advanced-listeners / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens if a passive listener calls preventDefault() anyway?

// ---- EXPLANATION ----
// Calling preventDefault() inside a listener registered with {passive: true}
// does not throw. The browser simply ignores the call and, in most browsers,
// logs a console warning that the call had no effect.
// This matters because the scroll or touch action still happens even though
// the code "asked" to cancel it.
// The trap is assuming preventDefault() always works - once a listener opts
// into passive mode, that call becomes a silent no-op.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const passiveScrollBox = document.getElementById("passiveScrollBox");

  passiveScrollBox.addEventListener("scroll", function (scrollEvent) {
    scrollEvent.preventDefault();
    console.log("called preventDefault, but the browser ignores it here");
  }, { passive: true });

  passiveScrollBox.dispatchEvent(new Event("scroll", { cancelable: true }));
  console.log("the box still scrolled normally");
}

// ---- OUTPUT ----
// Browser: the box scrolls normally and the console shows a passive-listener warning.
// Console: called preventDefault, but the browser ignores it here
//          the box still scrolled normally

// ---- ANSWER ----
// preventDefault() inside a passive listener is a silent no-op - the default
// action still happens.
