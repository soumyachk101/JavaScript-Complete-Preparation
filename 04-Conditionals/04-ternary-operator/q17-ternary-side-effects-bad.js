/* =============================================================
   04-Conditionals / 04-ternary-operator / Q17
   ============================================================= */

// ---- QUESTION ----
// Why is it considered bad practice to use a ternary only for its side effects
// instead of for its returned value?

// ---- BEKKHA (Bangla) ----
// Ternary-r kaj holo value dewa, kaj kora noy.
// Sudhu side effect-er jonno ternary likhle result undefined-e feled hoy.
// Porer developer bhabbe kono value use hocche, kintu hocche na.
// Sherokom khetre if / else likhai porishkar ar honest.

// ---- CODE ----
let notificationLog = [];
const hasNewMessage = true;

// Bad style: ternary sudhu side effect-er jonno, result feled dewa hocche
hasNewMessage ? notificationLog.push("new message") : notificationLog.push("no message");
console.log("bad style log  =", notificationLog);

// Good style: if / else, uddeshsho porishkar
notificationLog = [];
if (hasNewMessage) {
  notificationLog.push("new message");
} else {
  notificationLog.push("no message");
}
console.log("good style log =", notificationLog);

// Best: ternary value dey, if kaj kore
const messageLabel = hasNewMessage ? "new message" : "no message";
console.log("value style    =", messageLabel);

// ---- OUTPUT ----
// bad style log  = [ 'new message' ]
// good style log = [ 'new message' ]
// value style    = new message

// ---- UTTOR (short answer) ----
// Ternary value dewar jonno, kaj korar jonno noy. Side effect lagle if / else likho.
