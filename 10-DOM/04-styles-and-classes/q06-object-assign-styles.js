/* =============================================================
   10-DOM / 04-styles-and-classes / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you set several inline styles at once without repeating
// `element.style.` on every line?

// ---- EXPLANATION ----
// Object.assign(element.style, { ... }) copies each key of the object onto the
// style object, so one call sets many properties.
// The keys must be camelCase, exactly as if you were assigning them one by one.
// Important: this MERGES - existing inline styles that you do not mention
// survive untouched. That is the difference from cssText in the next question.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const assignBoxElement = document.getElementById("assignBox");

  assignBoxElement.style.borderStyle = "dashed";
  console.log("set beforehand:", assignBoxElement.style.borderStyle);

  Object.assign(assignBoxElement.style, {
    backgroundColor: "#eef6ff",
    borderWidth: "3px",
    borderColor: "#0b5fff",
    padding: "16px",
  });

  console.log("all inline styles now:", assignBoxElement.style.cssText);
  console.log("the earlier one survived:", assignBoxElement.style.borderStyle);
}

// ---- OUTPUT ----
// Browser: the box gets a pale blue fill and a thick blue dashed border.
// Console: set beforehand: dashed
//          all inline styles now: border-style: dashed; background-color: rgb(238, 246, 255); border-width: 3px; border-color: rgb(11, 95, 255); padding: 16px;
//          the earlier one survived: dashed

// ---- ANSWER ----
// Object.assign(element.style, {...}) sets many camelCase properties in one go, and merges instead of replacing.
