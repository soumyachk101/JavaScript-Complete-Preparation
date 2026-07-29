/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you implement throttle using timestamps, and how is it different from debounce?

// ---- EXPLANATION ----
// Throttle means: let the function run only once within a fixed time window, skipping the calls in between.
// In the timestamp version, lastRunTime is kept in a closure; if Date.now() -
// lastRunTime is greater than the limit, it runs, otherwise it's silently ignored.
// Difference from debounce: debounce runs after the last call, throttle runs at a regular interval.
// Use case: scroll or resize events - not running on every pixel, but once every 100ms.
// Common bug: starting with lastRunTime = Date.now() instead of 0 - then even the first call gets blocked.

// ---- CODE ----
function throttleFunction(originalFunction, limitMilliseconds) {
  let lastRunTime = 0; // 0 so the very first call always runs
  return function throttledVersion(...callArguments) {
    const currentTime = Date.now();
    if (currentTime - lastRunTime >= limitMilliseconds) {
      lastRunTime = currentTime;
      originalFunction(...callArguments);
      return;
    }
    console.log("throttled (ignored) call with:", callArguments[0]);
  };
}

function handleScrollPosition(positionValue) {
  console.log("SCROLL HANDLER RAN at position:", positionValue);
}

const throttledScrollHandler = throttleFunction(handleScrollPosition, 100);

console.log("scroll events start ...");
throttledScrollHandler(0);
setTimeout(() => throttledScrollHandler(40), 40);
setTimeout(() => throttledScrollHandler(140), 140);
setTimeout(() => throttledScrollHandler(170), 170);
setTimeout(() => throttledScrollHandler(280), 280);

setTimeout(() => {
  console.log("five scroll events happened, only three ran");
}, 350);

console.log("sync code finished, timers are pending");

// ---- OUTPUT ----
// scroll events start ...
// SCROLL HANDLER RAN at position: 0
// sync code finished, timers are pending
// throttled (ignored) call with: 40
// SCROLL HANDLER RAN at position: 140
// throttled (ignored) call with: 170
// SCROLL HANDLER RAN at position: 280
// five scroll events happened, only three ran

// ---- ANSWER ----
// Throttle checks the timestamp and runs once per limit window, skipping calls in between.
// Debounce runs once at the end, throttle runs at a regular interval.
