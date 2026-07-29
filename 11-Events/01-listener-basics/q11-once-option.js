/* =============================================================
   11-Events / 01-listener-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// What does the `{ once: true }` option do?

// ---- EXPLANATION ----
// With { once: true } the browser runs the listener for the first matching
// event and then removes it automatically.
// It saves you from writing removeEventListener by hand inside the handler,
// and it removes the listener even if the handler throws.
// It is ideal for one-time work such as an intro animation or accepting a
// cookie banner. Remember it counts events, not clicks on other elements:
// any dispatch of that event type on the element uses up the one run.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const onceButton = document.getElementById("onceButton");

  onceButton.addEventListener("click", function () {
    console.log("this runs only for the first click");
  }, { once: true });

  onceButton.addEventListener("click", function () {
    console.log("this normal listener runs every time");
  });

  onceButton.click();
  onceButton.click();
  onceButton.click();
}

// ---- OUTPUT ----
// Browser: the Run once button reacts fully the first time, then only the
//          normal listener answers.
// Console: this runs only for the first click
//          this normal listener runs every time
//          this normal listener runs every time
//          this normal listener runs every time

// ---- ANSWER ----
// { once: true } makes the browser detach the listener automatically right
// after its first run.
