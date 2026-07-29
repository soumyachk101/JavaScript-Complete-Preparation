/* =============================================================
   07-Arrays / 02-add-and-remove / Q05
   ============================================================= */

// ---- QUESTION ----
// Add three items at once to the end of a shopping cart with push(), and two
// items at once to the front with unshift(). Show the order the items land in.

// ---- BEKKHA (Bangla) ----
// push() ar unshift() dutoi ek sathe onek argument nite pare, comma diye.
// push("a","b","c") -> je order-e likhben sei order-e sesh-e boshbe.
// unshift("a","b") -> eta-o same order rakhe, "a" age "b" pore, ulta hoy na.
// Beginner-ra bhabe unshift ulta kore dey - kore na, group hisebe samne bosay.
// Dutoi final length return kore, ekbar-i return kore, per-item na.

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

// ---- UTTOR (short answer) ----
// push/unshift multiple argument ek sathe nite pare ebong likha order thik rakhe.
// Return value sob somoy final length.
