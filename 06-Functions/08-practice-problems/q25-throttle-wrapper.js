/* =============================================================
   06-Functions / 08-practice-problems / Q25
   ============================================================= */

// ---- QUESTION ----
// Write a throttle helper that lets a function run at most once per time window.

// ---- EXPLANATION ----
// Throttle remembers the timestamp of the last real run inside a closure.
// A new call runs only if enough time has passed since that timestamp, otherwise it is dropped.
// Debounce waits for silence and runs once at the end; throttle runs steadily during the noise.
// WHY: scroll, resize and mousemove handlers fire hundreds of times a second and need a ceiling.
// Common trap: initialising the last-run time to Date.now() - that swallows the very first call.

// ---- CODE ----
function throttle(wrappedFunction, windowInMs) {
  let lastRunTimestamp = 0;
  return function (...forwardedArguments) {
    const currentTimestamp = Date.now();
    if (currentTimestamp - lastRunTimestamp >= windowInMs) {
      lastRunTimestamp = currentTimestamp;
      wrappedFunction(...forwardedArguments);
    } else {
      console.log("dropped call with:", ...forwardedArguments);
    }
  };
}

let handlerRunCount = 0;
function handleScroll(scrollPosition) {
  handlerRunCount++;
  console.log("HANDLER RAN at position:", scrollPosition);
}

const throttledHandler = throttle(handleScroll, 50);

console.log("scroll burst starts ...");
throttledHandler(0);
throttledHandler(10);
throttledHandler(20);

setTimeout(() => throttledHandler(120), 70);
setTimeout(() => throttledHandler(130), 80);
setTimeout(() => throttledHandler(240), 150);

setTimeout(() => {
  console.log("six calls arrived, handler ran", handlerRunCount, "times");
}, 250);

// ---- OUTPUT ----
// scroll burst starts ...
// HANDLER RAN at position: 0
// dropped call with: 10
// dropped call with: 20
// HANDLER RAN at position: 120
// dropped call with: 130
// HANDLER RAN at position: 240
// six calls arrived, handler ran 3 times

// ---- ANSWER ----
// Keep the last run timestamp in a closure and only run when the window has fully elapsed.
// Throttle caps the rate during a burst, while debounce waits for the burst to end.
