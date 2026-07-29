/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q15
   ============================================================= */

// ---- QUESTION ----
// How do setInterval and clearInterval work together?

// ---- EXPLANATION ----
// setInterval schedules a callback to run again and again, roughly every N
// milliseconds, and returns a handle. The repetition never stops on its own:
// only clearInterval(handle) cancels it. In Node an active interval also keeps
// the process alive, so a forgotten one means the program never exits. The
// trap is calling clearInterval without keeping the handle it needs.

// ---- CODE ----
let tickCounter = 0;
const maximumTicks = 3;

const intervalHandle = setInterval(function onTick() {
  tickCounter += 1;
  console.log("tick number " + tickCounter);

  if (tickCounter === maximumTicks) {
    clearInterval(intervalHandle);
    console.log("clearInterval called after tick " + maximumTicks);
    console.log("interval stopped, process can now exit:", true);
  }
}, 20);

console.log("interval started, it will stop itself after " + maximumTicks + " ticks");

// ---- OUTPUT ----
// interval started, it will stop itself after 3 ticks
// tick number 1
// tick number 2
// tick number 3
// clearInterval called after tick 3
// interval stopped, process can now exit: true

// ---- ANSWER ----
// setInterval repeats until you cancel it with clearInterval using the handle
// it returned; without that call it repeats forever.
