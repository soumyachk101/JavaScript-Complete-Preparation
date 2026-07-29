/* =============================================================
   08-Strings / 05-split-join-templates / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you choose between two words inside a template literal using a ternary?

// ---- BEKKHA (Bangla) ----
// if-statement ${ } er bhitore chole na, kintu ternary expression chole
// karon ternary value return kore. Tai condition-based text ekhane likha jay.
// Singular / plural ba status message-er jonno eta best tool.
// Trap: ternary-r bhitore beshi logic dhukale line unreadable hoye jay.

// ---- CODE ----
const messageCount = 1;
const isUserOnline = false;

const inboxLine = `Tomar ${messageCount} ta ${messageCount === 1 ? "message" : "messages"} ache`;
const statusLine = `Status: ${isUserOnline ? "online" : "offline"}`;

console.log("count 1 hole    :", inboxLine);
console.log("status line     :", statusLine);
console.log("count 5 hole    :", `Tomar 5 ta ${5 === 1 ? "message" : "messages"} ache`);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// ${condition ? "a" : "b"} likhe template-er bhitore condition onujayi text bacha jay.
