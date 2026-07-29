/* =============================================================
   07-Arrays / 02-add-and-remove / Q05
   ============================================================= */

// ---- QUESTION ----
// Add three items at once to the end of a shopping cart with push(), and two
// items at once to the front with unshift(). Show the order the items land in.

// ---- EXPLANATION ----
// Both push() and unshift() can take many arguments at once, separated by commas.
// push("a","b","c") -> they land at the end in the order you wrote them.
// unshift("a","b") -> this also preserves the order, "a" first then "b", it doesn't get reversed.
// Beginners often think unshift reverses the order - it doesn't, it places them as a group at the front.
// Both return the final length, returned once, not per item.

// ---- CODE ----
const cartItems = ["rice"];
console.log("Start cartItems ->", cartItems);

const lengthAfterPush = cartItems.push("oil", "salt", "sugar");
console.log("push() returned ->", lengthAfterPush);
console.log("After push cartItems ->", cartItems);

const lengthAfterUnshift = cartItems.unshift("milk", "bread");
console.log("unshift() returned ->", lengthAfterUnshift);
console.log("After unshift cartItems ->", cartItems);

// ---- OUTPUT ----
// Start cartItems -> [ 'rice' ]
// push() returned -> 4
// After push cartItems -> [ 'rice', 'oil', 'salt', 'sugar' ]
// unshift() returned -> 6
// After unshift cartItems -> [ 'milk', 'bread', 'rice', 'oil', 'salt', 'sugar' ]

// ---- ANSWER ----
// push/unshift can take multiple arguments at once and preserve the written order.
// The return value is always the final length.
