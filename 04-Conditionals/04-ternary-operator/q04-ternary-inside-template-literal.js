/* =============================================================
   04-Conditionals / 04-ternary-operator / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you place a ternary operator inside a template literal to build a
// dynamic message?

// ---- EXPLANATION ----
// Only an expression can go inside a template literal's `${ }`.
// An if statement can't go there, but a ternary is an expression, so it fits perfectly.
// This is exactly why ternaries are so useful for building messages.
// Trap: if the ternary inside `${ }` gets long, it becomes hard to read - keep it short.

// ---- CODE ----
const unreadMessageCount = 1;
console.log("unreadMessageCount =", unreadMessageCount);

const notification = `You have ${unreadMessageCount} unread ${unreadMessageCount === 1 ? "message" : "messages"}`;
console.log(notification);

const manyMessages = 5;
console.log(`You have ${manyMessages} unread ${manyMessages === 1 ? "message" : "messages"}`);

const isLoggedIn = false;
console.log(`Status: ${isLoggedIn ? "online" : "offline"}`);

// ---- OUTPUT ----
// unreadMessageCount = 1
// You have 1 unread message
// You have 5 unread messages
// Status: offline

// ---- ANSWER ----
// Writing ${condition ? a : b} lets you make a decision inside a template literal.
// An if won't work there, because ${ } only accepts an expression.
