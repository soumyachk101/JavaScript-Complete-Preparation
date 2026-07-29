/* =============================================================
   07-Arrays / 01-array-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// Use Array.isArray() to test an array, an object, a string and null, and print
// each result with a clear label.

// ---- BEKKHA (Bangla) ----
// Array.isArray() holo ekmatro nirbhorjogyo upay array chena-r jonno.
// Eta true return kore shudhu tokhon jokhon value ekta real array, baki shob false.
// typeof-er cheye eta valo karon typeof object ar array-ke alada korte pare na.
// Trap: object jar length property ache (jemon {length: 3}) seta array-er moto dekhale-o
// isArray false dey - array-like object ar array ek jinis noy.
// Bonus: isArray cross-frame situation-eo thik kaj kore, instanceof shob somoy kore na.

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

// ---- UTTOR (short answer) ----
// Array.isArray() ekmatro shothik array check.
// Array-like object (length ache) tobuo false dey.
