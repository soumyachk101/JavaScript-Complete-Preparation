/* =============================================================
   04-Conditionals / 04-ternary-operator / Q17
   ============================================================= */

// ---- QUESTION ----
// Why is it considered bad practice to use a ternary only for its side effects
// instead of for its returned value?

// ---- EXPLANATION ----
// A ternary's job is to give a value, not to perform an action.
// Writing a ternary only for a side effect throws its result away as unused.
// The next developer might think a value is being used, but it isn't.
// In that kind of case, writing if/else is clearer and more honest.

// ---- CODE ----
let notificationLog = [];
const hasNewMessage = true;

// Bad style: the ternary is only for a side effect, its result is discarded
hasNewMessage ? notificationLog.push("new message") : notificationLog.push("no message");
console.log("bad style log  =", notificationLog);

// Good style: if / else, the intent is clear
notificationLog = [];
if (hasNewMessage) {
  notificationLog.push("new message");
} else {
  notificationLog.push("no message");
}
console.log("good style log =", notificationLog);

// Best: the ternary gives a value, if performs an action
const messageLabel = hasNewMessage ? "new message" : "no message";
console.log("value style    =", messageLabel);

// ---- OUTPUT ----
// bad style log  = [ 'new message' ]
// good style log = [ 'new message' ]
// value style    = new message

// ---- ANSWER ----
// A ternary is for giving a value, not for performing an action. Use if/else for side effects.
