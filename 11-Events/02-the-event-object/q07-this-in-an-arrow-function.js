/* =============================================================
   11-Events / 02-the-event-object / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does `this` fail to give you the element inside an arrow function handler?

// ---- EXPLANATION ----
// An arrow function has no `this` of its own. It borrows the `this` of the
// scope it was written in, and nothing the browser does can change that.
// In a plain script at the top level that surrounding `this` is the window,
// so the element is simply not there.
// The event object is still passed normally, so currentTarget still works.
// The trap is converting an old handler to an arrow function and breaking
// every line that used `this` inside it.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const arrowButton = document.getElementById("arrowButton");

  arrowButton.addEventListener("click", (clickEvent) => {
    console.log("this is the element:", this === clickEvent.currentTarget);
    console.log("this has a tagName:", typeof this.tagName);
    console.log("currentTarget id:", clickEvent.currentTarget.id);
  });

  arrowButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; clicking the button logs three lines.
// Console: this is the element: false
//          this has a tagName: undefined
//          currentTarget id: arrowButton

// ---- ANSWER ----
// Arrow functions inherit `this` from where they were written, so it is never the element.
