/* =============================================================
   07-Arrays / 02-add-and-remove / Q03
   ============================================================= */

// ---- QUESTION ----
// A queue of customers is waiting. Serve the first customer by removing them
// with shift(), then print who was served and who is still waiting.

// ---- EXPLANATION ----
// shift() removes the FIRST item of the array and returns that item.
// Like pop(), it returns a value, just from the opposite direction - from the start, not the end.
// push + shift are used to build a queue (FIFO) - enter at the back, leave from the front.
// Keep in mind: after shift(), all remaining items shift one position forward,
// so the indexes change - the item at index 1 becomes index 0.

// ---- CODE ----
const customerQueue = ["Rahim", "Karim", "Jamal"];
console.log("Start customerQueue ->", customerQueue);

const servedCustomer = customerQueue.shift();

console.log("shift() returned ->", servedCustomer);
console.log("Still waiting ->", customerQueue);
console.log("New first customer ->", customerQueue[0]);

// ---- OUTPUT ----
// Start customerQueue -> [ 'Rahim', 'Karim', 'Jamal' ]
// shift() returned -> Rahim
// Still waiting -> [ 'Karim', 'Jamal' ]
// New first customer -> Karim

// ---- ANSWER ----
// shift() removes the first item and returns it, and all remaining items move one position forward.
// push + shift = queue (FIFO).
