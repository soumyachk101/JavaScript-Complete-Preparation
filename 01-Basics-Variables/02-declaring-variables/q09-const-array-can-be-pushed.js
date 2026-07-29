/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q09
   ============================================================= */

// ---- QUESTION ----
// Can you push new items into an array that was declared with const?

// ---- BEKKHA (Bangla) ----
// Ha, kora jay -- karon array-o ekta object, ar const sudhu reference lock kore.
// push, pop, splice, index-e assign -- sob-i bhitorer poriborton, tai chole.
// Tai const array mane "khali array" noy; eta bodle-o jete pare.
// Sotti lock chaile Object.freeze lagbe (pore alada question-e ache).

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

// ---- UTTOR (short answer) ----
// const array-e push/pop/index change sob chole, karon reference-i lock,
// content noy.
