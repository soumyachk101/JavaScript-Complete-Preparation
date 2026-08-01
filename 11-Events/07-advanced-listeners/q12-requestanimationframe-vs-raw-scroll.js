/* =============================================================
   11-Events / 07-advanced-listeners / Q12
   ============================================================= */

// ---- QUESTION ----
// Why wrap scroll-driven work in requestAnimationFrame instead of running it
// directly in the scroll handler?

// ---- EXPLANATION ----
// The scroll event can fire many times per frame, faster than the screen can
// actually repaint. Doing layout-heavy work (like reading offsetTop or moving
// elements) on every single event wastes work the browser never gets to show.
// requestAnimationFrame batches that work: the raw handler just records the
// latest scroll position, and the rAF callback reads it once right before the
// next repaint, so expensive work runs at most once per frame.
// The trap is calling rAF-scheduled work multiple times per frame by not
// guarding against scheduling a second frame while one is already pending.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const rafScrollBox = document.getElementById("rafScrollBox");
  let frameAlreadyScheduled = false;
  let latestScrollTop = 0;

  rafScrollBox.addEventListener("scroll", function () {
    latestScrollTop = rafScrollBox.scrollTop;
    if (frameAlreadyScheduled) {
      return;
    }
    frameAlreadyScheduled = true;
    requestAnimationFrame(function () {
      console.log("expensive layout work ran once for scrollTop", latestScrollTop);
      frameAlreadyScheduled = false;
    });
  });

  rafScrollBox.scrollTop = 5;
  rafScrollBox.dispatchEvent(new Event("scroll"));
  rafScrollBox.scrollTop = 15;
  rafScrollBox.dispatchEvent(new Event("scroll"));
  console.log("two scroll events fired, but only one frame gets scheduled");
}

// ---- OUTPUT ----
// Browser: rapid scrolling still only does the heavy work once per animation frame.
// Console: two scroll events fired, but only one frame gets scheduled
//          expensive layout work ran once for scrollTop 15   (on the next frame)

// ---- ANSWER ----
// requestAnimationFrame collapses many scroll events into at most one piece of
// expensive work per repaint, instead of once per event.
