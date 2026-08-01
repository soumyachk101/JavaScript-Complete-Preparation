/* =============================================================
   11-Events / 07-advanced-listeners / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you throttle a scroll handler so it runs at most once per interval?

// ---- EXPLANATION ----
// A throttled handler tracks whether it is currently "on cooldown". The first
// call runs immediately and starts a timer; any calls that arrive before the
// timer finishes are dropped instead of queued.
// Unlike debounce, throttle guarantees the handler still fires regularly
// during continuous scrolling instead of waiting for scrolling to stop.
// The trap is confusing throttle with debounce - throttle fires during the
// burst at a fixed rate, debounce fires only after the burst ends.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const throttleScrollBox = document.getElementById("throttleScrollBox");
  let throttleOnCooldown = false;

  function throttle(handlerFunction, intervalMilliseconds) {
    return function (...handlerArguments) {
      if (throttleOnCooldown) {
        return;
      }
      throttleOnCooldown = true;
      handlerFunction.apply(null, handlerArguments);
      setTimeout(function () {
        throttleOnCooldown = false;
      }, intervalMilliseconds);
    };
  }

  const throttledScroll = throttle(function () {
    console.log("throttled scroll ran at scrollTop", throttleScrollBox.scrollTop);
  }, 200);

  throttleScrollBox.addEventListener("scroll", throttledScroll);

  throttleScrollBox.scrollTop = 10;
  throttleScrollBox.dispatchEvent(new Event("scroll"));
  throttleScrollBox.scrollTop = 20;
  throttleScrollBox.dispatchEvent(new Event("scroll"));
  console.log("second scroll during cooldown was dropped");
}

// ---- OUTPUT ----
// Browser: rapid scrolling logs at a fixed rate instead of on every scroll event.
// Console: throttled scroll ran at scrollTop 10
//          second scroll during cooldown was dropped

// ---- ANSWER ----
// Throttling runs the handler immediately then ignores further calls until a
// cooldown timer clears, capping the run rate during a burst.
