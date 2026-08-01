/* =============================================================
   11-Events / 08-practice-widgets / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you drive a progress bar from a simulated async task instead of
// jumping straight to 100%?

// ---- EXPLANATION ----
// setInterval repeatedly bumps the progress value by a fixed step and writes
// it onto the progress element, which stands in for reporting real progress
// from a fetch or file upload.
// Once the value reaches the max, the interval is cleared with
// clearInterval - forgetting that step is a common bug, since an interval
// left running keeps firing forever even after the task is logically done.
// The trap is setting progress.value = 100 immediately on task start "to be
// safe" - that defeats the point of a progress bar, which is to reflect
// gradual completion.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const startProgressButton = document.getElementById("startProgressButton");
  const progressBar = document.getElementById("progressBar");
  const progressStatus = document.getElementById("progressStatus");

  startProgressButton.addEventListener("click", function () {
    progressBar.value = 0;
    progressStatus.textContent = "starting...";
    console.log("task started");

    const intervalId = setInterval(function () {
      progressBar.value = progressBar.value + 25;
      progressStatus.textContent = progressBar.value + "%";
      console.log("progress:", progressBar.value + "%");

      if (progressBar.value >= progressBar.max) {
        clearInterval(intervalId);
        progressStatus.textContent = "done";
        console.log("interval cleared, task complete");
      }
    }, 200);
  });

  startProgressButton.click();
}

// ---- OUTPUT ----
// Browser: the progress bar fills in four steps over about 800ms, then stops.
// Console: task started
//          progress: 25%   (after 200ms)
//          progress: 50%   (after 400ms)
//          progress: 75%   (after 600ms)
//          progress: 100%  (after 800ms)
//          interval cleared, task complete

// ---- ANSWER ----
// A setInterval bumps the value in fixed steps and clears itself once it
// reaches max, so the bar visibly fills instead of jumping straight to done.
