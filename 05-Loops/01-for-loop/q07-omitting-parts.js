/* =============================================================
   05-Loops / 01-for-loop / Q07
   ============================================================= */

// ---- QUESTION ----
// Can you leave out any of the three parts in a for loop header?

// ---- EXPLANATION ----
// Yes, all three parts are optional — but the two semicolons must still be
// there. for (;;) means an infinite loop. You can also write the init
// outside the loop, or put the update inside the body.

// ---- CODE ----
let ticketNumber = 1;          // init outside

for (; ticketNumber <= 3; ) {  // both init and update left empty
  console.log("Ticket:", ticketNumber);
  ticketNumber++;              // update inside the body
}

// for (;;) { }  <- this is an infinite loop, won't stop without a break

// ---- OUTPUT ----
// Ticket: 1
// Ticket: 2
// Ticket: 3

// ---- ANSWER ----
// All three parts can be omitted, but the two semicolons are still required. for(;;) = infinite.
