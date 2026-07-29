/* =============================================================
   10-DOM / 04-styles-and-classes / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you set a single inline style on an element from JavaScript?

// ---- EXPLANATION ----
// Every element has a `style` object that maps directly to its inline
// style attribute. Assigning to a property on it writes a real inline
// style, exactly as if you had typed style="color: crimson" in the HTML.
// The value is always a STRING, and for lengths you must include the unit.
// A plain number like 20 is invalid CSS, so the browser silently ignores it.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const styleBoxElement = document.getElementById("styleBox");

  console.log("style attribute before:", styleBoxElement.getAttribute("style"));

  styleBoxElement.style.color = "crimson";
  styleBoxElement.style.padding = "20px";

  console.log("style attribute after:", styleBoxElement.getAttribute("style"));
  console.log("reading it back:", styleBoxElement.style.color);

  styleBoxElement.style.padding = 20;
  console.log("number with no unit -> padding stays:", styleBoxElement.style.padding);
}

// ---- OUTPUT ----
// Browser: the first box turns crimson and gets roomy padding.
// Console: style attribute before: null
//          style attribute after: color: crimson; padding: 20px;
//          reading it back: crimson
//          number with no unit -> padding stays: 20px

// ---- ANSWER ----
// element.style.someProperty = "value" writes an inline style; the value is a string and needs its unit.
