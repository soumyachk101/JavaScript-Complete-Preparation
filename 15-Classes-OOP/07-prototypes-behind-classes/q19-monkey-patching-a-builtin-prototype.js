/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q19
   ============================================================= */

// ---- QUESTION ----
// Can you add your own method to a built-in prototype like Array.prototype, and why is it risky?

// ---- EXPLANATION ----
// Yes -> built-in prototypes are ordinary objects, so an assignment gives every
// array in the whole program that method.
// That is exactly the problem: it is global, invisible, and it collides the day the
// language or a library adds a method with the same name.
// A plain assignment is also enumerable, so it leaks into every for...in loop over
// any array.
// The safe alternative is a normal helper function, or a subclass if you really
// need method syntax.

// ---- CODE ----
Array.prototype.lastItem = function () {
  return this[this.length - 1];
};

const cityNames = ["Kolkata", "Delhi", "Pune"];
console.log("patched method works:", cityNames.lastItem());
console.log("every array got it:", [1, 2, 3].lastItem());

const leakedKeys = [];
for (const keyName in cityNames) {
  leakedKeys.push(keyName);
}
console.log("for...in over the array now yields:", leakedKeys);

delete Array.prototype.lastItem;
console.log("after removing the patch:", typeof cityNames.lastItem);

function lastItemOf(anyArray) {
  return anyArray[anyArray.length - 1];
}
console.log("plain helper does the same:", lastItemOf(cityNames));

// ---- OUTPUT ----

// ---- ANSWER ----
// Patching a built-in prototype affects every value of that type globally and can
// collide with future methods, so use a helper function instead.
