/* =============================================================
   11-Events / 01-listener-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you remove a listener that was registered with the capture flag?

// ---- EXPLANATION ----
// A capture listener and a bubble listener are stored separately, even when
// the type and the function are the same.
// So removeEventListener must repeat the capture setting used at
// registration: { capture: true } or the plain boolean true.
// Calling removeEventListener without it targets the bubble slot, finds
// nothing, and leaves the capture listener happily running.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const captureBox = document.getElementById("captureBox");
  const captureChild = document.getElementById("captureChild");

  function handleCapturePhase() {
    console.log("capture listener ran");
  }

  captureBox.addEventListener("click", handleCapturePhase, { capture: true });

  captureChild.click();

  captureBox.removeEventListener("click", handleCapturePhase);
  console.log("removal without the capture flag did nothing");
  captureChild.click();

  captureBox.removeEventListener("click", handleCapturePhase, { capture: true });
  console.log("removal with { capture: true } worked");
  captureChild.click();
}

// ---- OUTPUT ----
// Browser: the capture listener keeps firing until the flag is matched.
// Console: capture listener ran
//          removal without the capture flag did nothing
//          capture listener ran
//          removal with { capture: true } worked

// ---- ANSWER ----
// The capture flag is part of the listener identity, so pass the same flag
// to removeEventListener.
