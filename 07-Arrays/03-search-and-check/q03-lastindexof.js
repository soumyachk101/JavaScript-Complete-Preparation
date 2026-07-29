/* =============================================================
   07-Arrays / 03-search-and-check / Q03
   ============================================================= */

// ---- QUESTION ----
// Use lastIndexOf() on an array of log entries to find the most recent occurrence
// of a value, and compare its result with indexOf() on the same array.

// ---- BEKKHA (Bangla) ----
// lastIndexOf() array-ke sesh theke shuru-r dike khoje, tai sesh match-er index dey.
// Na pele indexOf()-er motoi -1 dey, ar comparison o strict === diye hoy.
// lastIndexOf-er fromIndex ulto kaj kore: oi index theke pichon dike khoja shuru hoy.
// Trap: lastIndexOf(value, 0) mane sudhu index 0 dekhbe, purota array noy.
// Log ba history array-te "sob sesh kobe hoyeche" janar jonno eta perfect.

// ---- CODE ----
const loginEvents = ["login", "logout", "login", "purchase", "logout"];

console.log("Step 1 - login events:", loginEvents);
console.log("Step 2 - indexOf logout (first):", loginEvents.indexOf("logout"));
console.log("Step 3 - lastIndexOf logout (last):", loginEvents.lastIndexOf("logout"));
console.log("Step 4 - lastIndexOf login:", loginEvents.lastIndexOf("login"));
console.log("Step 5 - lastIndexOf refund (missing):", loginEvents.lastIndexOf("refund"));

console.log("Step 6 - lastIndexOf login searching back from 1:", loginEvents.lastIndexOf("login", 1));
console.log("Step 7 - lastIndexOf logout searching back from 0:", loginEvents.lastIndexOf("logout", 0));

const lastLogoutIndex = loginEvents.lastIndexOf("logout");
console.log("Step 8 - events after the last logout:", loginEvents.slice(lastLogoutIndex + 1));

// ---- OUTPUT ----
// Step 1 - login events: [ 'login', 'logout', 'login', 'purchase', 'logout' ]
// Step 2 - indexOf logout (first): 1
// Step 3 - lastIndexOf logout (last): 4
// Step 4 - lastIndexOf login: 2
// Step 5 - lastIndexOf refund (missing): -1
// Step 6 - lastIndexOf login searching back from 1: 0
// Step 7 - lastIndexOf logout searching back from 0: -1
// Step 8 - events after the last logout: []

// ---- UTTOR (short answer) ----
// lastIndexOf() sesh theke khoje ar sesh match-er index dey, na pele -1.
// Er fromIndex pichon dike khoja shuru korar point, tai indexOf-er ulto kaj kore.
