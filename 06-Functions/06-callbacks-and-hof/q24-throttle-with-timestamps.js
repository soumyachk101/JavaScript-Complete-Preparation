/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you implement throttle using timestamps, and how is it different from debounce?

// ---- BEKKHA (Bangla) ----
// Throttle mane: nirdisto somoy e sudhu ekbar function chalte dao, majher call gulo bad.
// Timestamp version e closure te lastRunTime rakha hoy; Date.now() - lastRunTime jodi
// limit er cheye boro hoy tobei chalano hoy, na hole chup chap ignore.
// Debounce er sathe parthokko: debounce sesh call er por chole, throttle regular interval e chole.
// Use case: scroll ba resize event - protita pixel e na chalie protita 100ms e ekbar.
// Common bug: lastRunTime = 0 na diye Date.now() diye shuru kora - tokhon first call o block hoy.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Throttle timestamp dekhe protita limit somoy e ekbar chalay, majher call bad dey.
// Debounce sesh e ekbar, throttle regular interval e.
