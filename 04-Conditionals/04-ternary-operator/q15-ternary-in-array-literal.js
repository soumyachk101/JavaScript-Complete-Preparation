/* =============================================================
   04-Conditionals / 04-ternary-operator / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you use a ternary inside an array literal, and how do you conditionally
// leave an item out of an array?

// ---- BEKKHA (Bangla) ----
// Array literal-er bhitore-o expression bose, tai ternary kaj kore.
// Item-er value badlate direct ternary lekho.
// Item purota bad dite hole spread korte hoy: ...(cond ? [item] : []).
// Trap: ternary sudhu value badlay, item ta remove kore na.

// ---- CODE ----
const isAdminUser = true;

const menuItems = ["Home", "Profile", isAdminUser ? "Admin Panel" : "Help"];
console.log("menuItems =", menuItems);

// Item purota bad dite hole spread lagbe
const isPremiumUser = false;
const featureList = ["basic", ...(isPremiumUser ? ["premium reports"] : []), "logout"];
console.log("featureList =", featureList);

const premiumList = ["basic", ...(true ? ["premium reports"] : []), "logout"];
console.log("premiumList =", premiumList);

// ---- OUTPUT ----
// menuItems = [ 'Home', 'Profile', 'Admin Panel' ]
// featureList = [ 'basic', 'logout' ]
// premiumList = [ 'basic', 'premium reports', 'logout' ]

// ---- UTTOR (short answer) ----
// Array-r bhitore ternary value badlay; item bad dite ...(cond ? [x] : []) lagbe.
