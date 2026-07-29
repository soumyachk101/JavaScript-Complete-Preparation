/* =============================================================
   04-Conditionals / 06-logical-operators / Q21
   ============================================================= */

// ---- QUESTION ----
// How can `&&` be used to produce conditional output in one line instead of an
// `if` statement, and what trap must you avoid when doing that?

// ---- EXPLANATION ----
// `condition && value` -> if the condition is true, use value, otherwise the condition's falsy value.
// This pattern is very common in UI code: `badgeCount > 0 && "New!"` style.
// Trap: making a number directly the condition means 0 is falsy and 0 itself is
// returned, so the screen shows "0". Write a comparison instead: `count > 0 && ...`
// If two branches are needed, don't use &&, use a ternary.

// ---- CODE ----
let unreadCount = 3;
console.log("unreadCount =", unreadCount);
console.log("output ->", unreadCount > 0 && "You have " + unreadCount + " new messages");

unreadCount = 0;
console.log("unreadCount =", unreadCount);
console.log("correct way ->", unreadCount > 0 && "You have new messages");
console.log("wrong way   ->", unreadCount && "You have new messages", "<- the 0 got printed");

const isPremiumUser = true;
console.log("badge ->", isPremiumUser && "[PREMIUM]");

// use a ternary if two branches are needed
console.log("ternary ->", unreadCount > 0 ? "there are new messages" : "no new messages");

// ---- OUTPUT ----
// unreadCount = 3
// output -> You have 3 new messages
// unreadCount = 0
// correct way -> false
// wrong way   -> 0 <- the 0 got printed
// badge -> [PREMIUM]
// ternary -> no new messages

// ---- ANSWER ----
// condition && value gives conditional output in one line.
// Don't make a number directly the condition, write count > 0 - otherwise 0 gets printed.
