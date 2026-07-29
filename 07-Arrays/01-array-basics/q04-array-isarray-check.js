/* =============================================================
   07-Arrays / 01-array-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// Use Array.isArray() to test an array, an object, a string and null, and print
// each result with a clear label.

// ---- EXPLANATION ----
// Array.isArray() is the only reliable way to identify an array.
// It returns true only when the value is a real array; everything else returns false.
// It's better than typeof because typeof cannot distinguish an object from an array.
// Trap: an object that has a length property (like {length: 3}) may look array-like,
// but isArray still returns false - an array-like object is not the same as an array.
// Bonus: isArray also works correctly across frames/contexts, unlike instanceof which doesn't always.

// ---- CODE ----
const cartItems = ["pen", "book"];
const cartSummary = { totalPrice: 250 };
const fakeArrayLike = { length: 2, 0: "pen", 1: "book" };
const shopName = "Boi Bitan";
const emptyValue = null;

console.log("isArray cartItems ->", Array.isArray(cartItems));
console.log("isArray cartSummary ->", Array.isArray(cartSummary));
console.log("isArray fakeArrayLike ->", Array.isArray(fakeArrayLike));
console.log("isArray shopName ->", Array.isArray(shopName));
console.log("isArray emptyValue ->", Array.isArray(emptyValue));

// ---- OUTPUT ----
// isArray cartItems -> true
// isArray cartSummary -> false
// isArray fakeArrayLike -> false
// isArray shopName -> false
// isArray emptyValue -> false

// ---- ANSWER ----
// Array.isArray() is the only correct way to check for an array.
// An array-like object (with a length property) still returns false.
