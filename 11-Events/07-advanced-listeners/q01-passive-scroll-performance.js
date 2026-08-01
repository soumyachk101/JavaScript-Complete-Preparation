/* =============================================================
   11-Events / 07-advanced-listeners / Q01
   ============================================================= */

// ---- QUESTION ----
// What problem does the passive listener option solve for scroll performance?

// ---- EXPLANATION ----
// A scroll or touchmove listener is allowed to call preventDefault(), so by
// default the browser must run the handler and wait for it to finish before
// it knows whether scrolling is still allowed. That wait can cause visible
// jank on long pages or slow devices.
// {passive: true} is a promise to the browser that this handler will never
// call preventDefault(), so the browser can start scrolling immediately
// instead of waiting on the handler.
// The trap is thinking passive changes what the handler receives - it does
// not, it only changes when the browser is allowed to scroll.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const scrollBox = document.getElementById("scrollBox");

  scrollBox.addEventListener("scroll", function () {
    console.log("passive scroll handler ran, browser did not wait for it");
  }, { passive: true });

  scrollBox.scrollTop = 40;
  scrollBox.dispatchEvent(new Event("scroll"));
}

// ---- OUTPUT ----
// Browser: scrolling the small box runs the handler without blocking the scroll.
// Console: passive scroll handler ran, browser did not wait for it

// ---- ANSWER ----
// passive:true lets the browser scroll immediately instead of waiting for the
// handler, because the handler promises never to call preventDefault().
