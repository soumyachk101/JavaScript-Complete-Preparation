/* =============================================================
   10-DOM / 04-styles-and-classes / Q02
   ============================================================= */

// ---- QUESTION ----
// Why is it `style.backgroundColor` and not `style.background-color`?

// ---- EXPLANATION ----
// CSS uses dashes, JavaScript property names cannot contain a dash, because
// `style.background-color` would be read as a subtraction. So the DOM exposes
// every dashed CSS property in camelCase: background-color -> backgroundColor,
// font-size -> fontSize, border-top-width -> borderTopWidth.
// The trap: a misspelled name does not throw. It just quietly does nothing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const camelCaseBoxElement = document.getElementById("camelCaseBox");

  camelCaseBoxElement.style.backgroundColor = "lightyellow";
  camelCaseBoxElement.style.borderTopWidth = "6px";
  console.log("camelCase worked:", camelCaseBoxElement.getAttribute("style"));

  camelCaseBoxElement.style.fontsize = "28px";
  console.log("lowercase 'fontsize' did nothing:", camelCaseBoxElement.style.fontSize);
  console.log("still no font-size in the attribute:", camelCaseBoxElement.getAttribute("style"));

  camelCaseBoxElement.style.setProperty("font-size", "28px");
  console.log("dashed name via setProperty:", camelCaseBoxElement.style.fontSize);
}

// ---- OUTPUT ----
// Browser: the box gets a pale yellow background, a thick top border and bigger text.
// Console: camelCase worked: background-color: lightyellow; border-top-width: 6px;
//          lowercase 'fontsize' did nothing:
//          still no font-size in the attribute: background-color: lightyellow; border-top-width: 6px;
//          dashed name via setProperty: 28px

// ---- ANSWER ----
// In element.style use camelCase names; if you want the real dashed CSS name, use setProperty.
