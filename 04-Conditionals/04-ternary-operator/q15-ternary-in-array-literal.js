/* =============================================================
   04-Conditionals / 04-ternary-operator / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you use a ternary inside an array literal, and how do you conditionally
// leave an item out of an array?

// ---- EXPLANATION ----
// An expression also fits inside an array literal, so a ternary works fine.
// To change an item's value, write the ternary directly.
// To leave the item out entirely, you need to spread: `...(cond ? [item] : [])`.
// Trap: a plain ternary only changes the value, it doesn't remove the item.

// ---- CODE ----
const isAdminUser = true;

const menuItems = ["Home", "Profile", isAdminUser ? "Admin Panel" : "Help"];
console.log("menuItems =", menuItems);

// To leave the item out entirely, spread is needed
const isPremiumUser = false;
const featureList = ["basic", ...(isPremiumUser ? ["premium reports"] : []), "logout"];
console.log("featureList =", featureList);

const premiumList = ["basic", ...(true ? ["premium reports"] : []), "logout"];
console.log("premiumList =", premiumList);

// ---- OUTPUT ----
// menuItems = [ 'Home', 'Profile', 'Admin Panel' ]
// featureList = [ 'basic', 'logout' ]
// premiumList = [ 'basic', 'premium reports', 'logout' ]

// ---- ANSWER ----
// A ternary inside an array only changes the value; to remove the item, use ...(cond ? [x] : []).
