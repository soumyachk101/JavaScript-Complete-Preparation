/* =============================================================
   05-Loops / 04-break-continue / Q05
   ============================================================= */

// ---- QUESTION ----
// In a nested loop, which loop does `break` stop?

// ---- BEKKHA (Bangla) ----
// Sudhu je loop-er BHITORE break lekha ache, seta-i thame. Baire-r loop
// chalte thake.
// Niche dekho — bhitorer loop prottek bar taratari thamche, kintu baire-r
// loop puro 3 bar cholche.

// ---- CODE ----
for (let outerIndex = 0; outerIndex < 3; outerIndex++) {
  console.log("outer round:", outerIndex);

  for (let innerIndex = 0; innerIndex < 5; innerIndex++) {
    if (innerIndex === 2) {
      console.log("  inner break at", innerIndex);
      break;
    }
    console.log("  inner:", innerIndex);
  }
}

// ---- OUTPUT ----
// outer round: 0
//   inner: 0
//   inner: 1
//   inner break at 2
// outer round: 1
//   inner: 0
//   inner: 1
//   inner break at 2
// outer round: 2
//   inner: 0
//   inner: 1
//   inner break at 2

// ---- UTTOR (short answer) ----
// break sudhu tar nijer (sobcheye kachher) loop thamay.
