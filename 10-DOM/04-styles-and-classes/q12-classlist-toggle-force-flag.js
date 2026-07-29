/* =============================================================
   10-DOM / 04-styles-and-classes / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the second argument of classList.toggle, the "force" flag?

// ---- EXPLANATION ----
// toggle("name", condition) stops flipping and starts obeying: a true condition
// means add, a false condition means remove. Calling it twice with the same
// condition changes nothing.
// This is how you drive a class straight from state - "is this value over
// budget?" - instead of tracking whether you have toggled an odd or even
// number of times. Note that toggle(name, false) is the safe way to remove.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const forceToggleBoxElement = document.getElementById("forceToggleBox");
  const monthlySpend = 1250;
  const monthlyBudget = 1000;

  const isOverBudget = monthlySpend > monthlyBudget;
  forceToggleBoxElement.classList.toggle("highlight", isOverBudget);
  console.log("over budget?", isOverBudget, "| classes:", forceToggleBoxElement.className);

  forceToggleBoxElement.classList.toggle("highlight", isOverBudget);
  console.log("same condition again, still:", forceToggleBoxElement.className);

  forceToggleBoxElement.classList.toggle("highlight", false);
  console.log("condition turned false:", forceToggleBoxElement.className);
}

// ---- OUTPUT ----
// Browser: the box flashes highlighted, then ends up plain again.
// Console: over budget? true | classes: box highlight
//          same condition again, still: box highlight
//          condition turned false: box

// ---- ANSWER ----
// toggle(name, condition) forces the class on for true and off for false, so it is idempotent and state-driven.
