/* =============================================================
   11-Events / 08-practice-widgets / Q25
   ============================================================= */

// ---- QUESTION ----
// How do you build a stopwatch with independent start, stop, and reset
// buttons?

// ---- EXPLANATION ----
// Start records the current time and begins a setInterval that recalculates
// elapsed time on every tick; Stop clears that interval so the display
// freezes; Reset clears the interval too (in case it is still running) and
// zeroes both the elapsed time and the display.
// Guarding Start so it does nothing if an interval is already running avoids
// stacking up multiple intervals from repeated clicks, which would make the
// display tick faster than real time.
// The trap is only clearing the interval in Stop and not also in Reset -
// resetting while running would leave a stale interval overwriting the
// zeroed display a moment later.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const stopwatchDisplay = document.getElementById("stopwatchDisplay");
  const stopwatchStartButton = document.getElementById("stopwatchStartButton");
  const stopwatchStopButton = document.getElementById("stopwatchStopButton");
  const stopwatchResetButton = document.getElementById("stopwatchResetButton");
  let intervalId = null;
  let elapsedMilliseconds = 0;
  let startTime = 0;

  function render() {
    stopwatchDisplay.textContent = (elapsedMilliseconds / 1000).toFixed(1) + "s";
  }

  stopwatchStartButton.addEventListener("click", function () {
    if (intervalId !== null) {
      return;
    }
    startTime = Date.now() - elapsedMilliseconds;
    intervalId = setInterval(function () {
      elapsedMilliseconds = Date.now() - startTime;
      render();
    }, 100);
    console.log("stopwatch started");
  });

  stopwatchStopButton.addEventListener("click", function () {
    clearInterval(intervalId);
    intervalId = null;
    console.log("stopwatch stopped at", (elapsedMilliseconds / 1000).toFixed(1) + "s");
  });

  stopwatchResetButton.addEventListener("click", function () {
    clearInterval(intervalId);
    intervalId = null;
    elapsedMilliseconds = 0;
    render();
    console.log("stopwatch reset to 0.0s");
  });

  stopwatchStartButton.click();
  stopwatchStopButton.click();
  stopwatchResetButton.click();
}

// ---- OUTPUT ----
// Browser: the display counts up in tenths of a second, freezes on Stop, and returns to 0.0s on Reset.
// Console: stopwatch started
//          stopwatch stopped at 0.0s
//          stopwatch reset to 0.0s

// ---- ANSWER ----
// Start guards against a duplicate interval, Stop clears it, and Reset clears
// it too while zeroing the elapsed time, so the three buttons never conflict.
