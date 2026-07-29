/* =============================================================
   10-DOM / 07-events-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// What does the `{ once: true }` option do?

// ---- EXPLANATION ----
// With { once: true } the listener runs one time and the browser removes it
// for you, so you never have to keep a reference around for removeEventListener.
// Perfect for one-shot work: a welcome banner, an "accept terms" click, or
// waiting for the first interaction before starting audio.
// The removal happens automatically even if your handler throws.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const onceButton = document.getElementById("onceButton");
  let runCount = 0;

  onceButton.addEventListener("click", function () {
    runCount = runCount + 1;
    console.log("Handler ran. Times so far:", runCount);
  }, { once: true });

  onceButton.click();
  onceButton.click();
  onceButton.click();

  console.log("Three clicks fired, handler ran", runCount, "time.");
}

// ---- OUTPUT ----
// Browser: the "Run once" button responds to the very first click only.
// Console: Handler ran. Times so far: 1
//          Three clicks fired, handler ran 1 time.

// ---- ANSWER ----
// { once: true } fires the listener a single time and then removes it automatically.
