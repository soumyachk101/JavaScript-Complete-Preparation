/* =============================================================
   11-Events / 08-practice-widgets / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you detect "user scrolled near the bottom" without IntersectionObserver?

// ---- EXPLANATION ----
// On every scroll event, compare scrollTop + clientHeight against scrollHeight.
// Once that sum gets within some threshold of the total scrollable height, the
// user is near the bottom and it is time to load more content.
// A loading flag prevents the same scroll position from triggering multiple
// overlapping loads while the first load is still in flight.
// The trap is checking scrollTop === scrollHeight - clientHeight for an exact
// match - fractional pixel values on some displays mean that exact equality
// rarely happens, so a threshold comparison is required instead.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const infiniteScrollBox = document.getElementById("infiniteScrollBox");
  const infiniteScrollStatus = document.getElementById("infiniteScrollStatus");
  const nearBottomThreshold = 50;
  let isLoading = false;

  infiniteScrollBox.addEventListener("scroll", function () {
    const distanceFromBottom = infiniteScrollBox.scrollHeight - infiniteScrollBox.scrollTop - infiniteScrollBox.clientHeight;
    if (distanceFromBottom > nearBottomThreshold || isLoading) {
      return;
    }
    isLoading = true;
    infiniteScrollStatus.textContent = "loading more...";
    console.log("near bottom, loading more content");
    setTimeout(function () {
      isLoading = false;
      infiniteScrollStatus.textContent = "loaded";
      console.log("load finished, ready for the next trigger");
    }, 500);
  });

  infiniteScrollBox.scrollTop = infiniteScrollBox.scrollHeight;
  infiniteScrollBox.dispatchEvent(new Event("scroll"));
}

// ---- OUTPUT ----
// Browser: scrolling the box to the bottom logs a load, then finishes after 500ms.
// Console: near bottom, loading more content
//          load finished, ready for the next trigger   (after 500ms)

// ---- ANSWER ----
// Compare scrollTop + clientHeight against scrollHeight with a small threshold
// on every scroll event, guarded by a loading flag against duplicate triggers.
