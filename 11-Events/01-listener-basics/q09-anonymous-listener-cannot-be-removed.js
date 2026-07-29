/* =============================================================
   11-Events / 01-listener-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// Why can an anonymous or arrow function listener not be removed later?

// ---- EXPLANATION ----
// Every time you write a function expression you create a brand new function
// object, even if the source text is identical.
// So the arrow function passed to removeEventListener is a different object
// from the one passed to addEventListener, and no match is found.
// Two functions that look the same are not equal in JavaScript.
// The fix is to store the function in a const and pass that same const to
// both calls.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const anonButton = document.getElementById("anonButton");

  anonButton.addEventListener("click", () => {
    console.log("arrow listener still attached");
  });

  // Looks identical, but it is a different function object.
  anonButton.removeEventListener("click", () => {
    console.log("arrow listener still attached");
  });

  anonButton.click();

  const handleStoredClick = () => {
    console.log("stored listener ran");
  };

  anonButton.addEventListener("click", handleStoredClick);
  anonButton.removeEventListener("click", handleStoredClick);
  console.log("stored listener removed successfully");

  anonButton.click();
}

// ---- OUTPUT ----
// Browser: the arrow listener keeps firing on every click of Anon button.
// Console: arrow listener still attached
//          stored listener removed successfully
//          arrow listener still attached

// ---- ANSWER ----
// An inline function is a new object each time, so it can never be matched;
// keep a reference in a variable if the listener must be removable.
