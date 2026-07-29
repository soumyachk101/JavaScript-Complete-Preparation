/* =============================================================
   07-Arrays / 02-add-and-remove / Q03
   ============================================================= */

// ---- QUESTION ----
// A queue of customers is waiting. Serve the first customer by removing them
// with shift(), then print who was served and who is still waiting.

// ---- BEKKHA (Bangla) ----
// shift() array-er PROTHOM item ta sorai ebong sei item ta return kore.
// pop()-er moto-i value return kore, sudhu direction ulta - sesh na, suru theke.
// Queue (FIFO) banate push + shift use hoy - pichon-e dhuke samne theke ber hoy.
// Mone rakhben: shift() korle baki sob item ek ghor samne shift hoye jay,
// tai index gulo change hoye jay - index 1 er item index 0 hoye jay.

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

// ---- UTTOR (short answer) ----
// shift() prothom item remove kore ebong seta return kore, baki sob ek ghor samne ashe.
// push + shift = queue (FIFO).
