/* =============================================================
   05-Loops / 01-for-loop / Q07
   ============================================================= */

// ---- QUESTION ----
// Can you leave out any of the three parts in a for loop header?

// ---- BEKKHA (Bangla) ----
// Ha, tinte part-i optional — kintu semicolon duita thakte-i hobe.
// for (;;) mane infinite loop. Init baire likhle-o cholé, update body-r
// bhitore likhle-o cholé.

// ---- CODE ----
let ticketNumber = 1;          // init baire

for (; ticketNumber <= 3; ) {  // init ar update duitoi faka
  console.log("Ticket:", ticketNumber);
  ticketNumber++;              // update body-r bhitore
}

// for (;;) { }  <- eta infinite loop, break chara thambe na

// ---- OUTPUT ----
// Ticket: 1
// Ticket: 2
// Ticket: 3

// ---- UTTOR (short answer) ----
// Tinte part-i baad dewa jay, kintu duito semicolon lagbe-i. for(;;) = infinite.
