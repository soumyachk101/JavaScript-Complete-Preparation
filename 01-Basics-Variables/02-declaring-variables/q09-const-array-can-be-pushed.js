/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q09
   ============================================================= */

// ---- QUESTION ----
// Can you push new items into an array that was declared with const?

// ---- EXPLANATION ----
// Yes, it works -- because an array is also an object, and const only
// locks the reference.
// push, pop, splice, assigning by index -- these are all internal changes,
// so they're allowed.
// So a const array doesn't mean "an empty array"; it can still change.
// To truly lock it, you'd need Object.freeze (covered in a later question).

// ---- CODE ----
const shoppingCart = ["laptop"];
console.log("Start:", shoppingCart);

shoppingCart.push("mouse");
console.log("After push:", shoppingCart);

shoppingCart[0] = "gaming laptop";
console.log("After index assignment:", shoppingCart);

shoppingCart.pop();
console.log("After pop:", shoppingCart);

console.log("Length is now:", shoppingCart.length);

// ---- OUTPUT ----
// Start: [ 'laptop' ]
// After push: [ 'laptop', 'mouse' ]
// After index assignment: [ 'gaming laptop', 'mouse' ]
// After pop: [ 'gaming laptop' ]
// Length is now: 1

// ---- ANSWER ----
// push/pop/index changes all work on a const array, because only the
// reference is locked, not the content.
