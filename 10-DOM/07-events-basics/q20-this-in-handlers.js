/* =============================================================
   10-DOM / 07-events-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside a normal function handler versus an arrow function handler?

// ---- EXPLANATION ----
// In a normal function handler the browser sets `this` to the element the
// listener is attached to - the same thing as event.currentTarget.
// An arrow function has no `this` of its own; it keeps whatever `this` the
// surrounding scope had, which at the top level of a script is undefined in
// strict mode or window otherwise.
// The safe habit: use event.currentTarget instead of `this`, and then both
// function styles behave identically.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const actionButton = document.getElementById("actionButton");

  actionButton.addEventListener("click", function (clickEvent) {
    console.log("normal function - this is:", this.id);
    console.log("normal function - currentTarget:", clickEvent.currentTarget.id);
  });

  actionButton.addEventListener("click", (clickEvent) => {
    console.log("arrow - this is the button?", this === clickEvent.currentTarget);
    console.log("arrow - currentTarget still works:", clickEvent.currentTarget.id);
  });

  actionButton.click();
}

// ---- OUTPUT ----
// Browser: no visible change; the two handlers report their own `this`.
// Console: normal function - this is: actionButton
//          normal function - currentTarget: actionButton
//          arrow - this is the button? false
//          arrow - currentTarget still works: actionButton

// ---- ANSWER ----
// `this` is the element only in a normal function; use event.currentTarget and it works in both.
