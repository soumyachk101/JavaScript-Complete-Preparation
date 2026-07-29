/* =============================================================
   08-Strings / 05-split-join-templates / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you choose between two words inside a template literal using a ternary?

// ---- EXPLANATION ----
// An if-statement doesn't work inside ${ }, but a ternary expression does,
// since a ternary returns a value. So condition-based text can be written here.
// This is the best tool for singular/plural or status messages.
// Trap: cramming too much logic inside the ternary makes the line unreadable.

// ---- CODE ----
const messageCount = 1;
const isUserOnline = false;

const inboxLine = `You have ${messageCount} ${messageCount === 1 ? "message" : "messages"}`;
const statusLine = `Status: ${isUserOnline ? "online" : "offline"}`;

console.log("when count is 1    :", inboxLine);
console.log("status line     :", statusLine);
console.log("when count is 5    :", `You have 5 ${5 === 1 ? "message" : "messages"}`);

// ---- OUTPUT ----
// when count is 1    : You have 1 message
// status line     : Status: offline
// when count is 5    : You have 5 messages

// ---- ANSWER ----
// Write ${condition ? "a" : "b"} inside the template to choose text based on a condition.
