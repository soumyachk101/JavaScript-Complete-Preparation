/* =============================================================
   10-DOM / 04-styles-and-classes / Q08
   ============================================================= */

// ---- QUESTION ----
// What do setProperty and removeProperty give you that plain assignment does not?

// ---- EXPLANATION ----
// setProperty takes the real dashed CSS name, so you can pass a name held in a
// variable, and it accepts a third argument: "important".
// That third argument is the only way to write !important from JavaScript -
// putting "!important" inside the value of a normal assignment is invalid and
// gets thrown away. removeProperty deletes one declaration and returns its old
// value, which is cleaner than assigning "" and hoping.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const propertyBoxElement = document.getElementById("propertyBox");

  propertyBoxElement.style.fontWeight = "bold !important";
  console.log("!important by assignment:", JSON.stringify(propertyBoxElement.style.fontWeight));

  propertyBoxElement.style.setProperty("background-color", "gold");
  propertyBoxElement.style.setProperty("border", "3px solid black");
  propertyBoxElement.style.setProperty("color", "darkred", "important");

  console.log("priority of color:", propertyBoxElement.style.getPropertyPriority("color"));
  console.log("the border we removed was:", propertyBoxElement.style.removeProperty("border"));
  console.log("border now:", JSON.stringify(propertyBoxElement.style.border));
  console.log("whole attribute:", propertyBoxElement.style.cssText);
}

// ---- OUTPUT ----
// Browser: the box turns gold with dark red text and no border.
// Console: !important by assignment: ""
//          priority of color: important
//          the border we removed was: 3px solid black
//          border now: ""
//          whole attribute: background-color: gold; color: darkred !important;

// ---- ANSWER ----
// setProperty(name, value, "important") uses real CSS names and is the only way to set !important; removeProperty deletes one and returns it.
