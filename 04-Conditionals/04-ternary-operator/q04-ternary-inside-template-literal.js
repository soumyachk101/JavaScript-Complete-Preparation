/* =============================================================
   04-Conditionals / 04-ternary-operator / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you place a ternary operator inside a template literal to build a
// dynamic message?

// ---- BEKKHA (Bangla) ----
// Template literal-er ${ } er bhitore sudhu expression bosano jay.
// if statement okhane bosbe na, kintu ternary expression tai porfectly bose.
// Ei karone message banate ternary khub kaje lage.
// Trap: ${ } er bhitore ternary lomba hole porte kosto hoy, choto rakho.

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

// ---- UTTOR (short answer) ----
// ${condition ? a : b} likhle template literal-er bhitore decision newa jay.
// if okhane cholbe na, karon ${ } sudhu expression ney.
