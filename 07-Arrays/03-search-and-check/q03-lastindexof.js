/* =============================================================
   07-Arrays / 03-search-and-check / Q03
   ============================================================= */

// ---- QUESTION ----
// Use lastIndexOf() on an array of log entries to find the most recent occurrence
// of a value, and compare its result with indexOf() on the same array.

// ---- EXPLANATION ----
// lastIndexOf() searches the array starting from the end towards the beginning, so it gives the index of the last match.
// If not found it returns -1 just like indexOf(), and the comparison also uses strict ===.
// lastIndexOf's fromIndex works in reverse: it starts searching backward from that index.
// Trap: lastIndexOf(value, 0) means it only looks at index 0, not the whole array.
// This is perfect for finding "when did this last happen" in a log or history array.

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

// ---- ANSWER ----
// lastIndexOf() searches from the end and gives the index of the last match, or -1 if not found.
// Its fromIndex is the point to start searching backward from, so it works the opposite of indexOf.
