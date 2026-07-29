/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q01
   ============================================================= */

// ---- QUESTION ----
// Take an array of three race winners and pull each name into its own named
// variable, first using index access and then using array destructuring.

// ---- BEKKHA (Bangla) ----
// Array destructuring mane holo array-r element gulo position onujayi
// alada variable-e khule newa. Bam dike [ ] likhle JS bujhe ney
// "eta array pattern", tai eta array banachhe na, khulchhe.
// Order-tai sob kichu: prothom variable index 0 pabe, ditiyo index 1.
// Trap: name match kore na, only POSITION match kore.

// ---- CODE ----
const raceWinners = ["Rahim", "Karim", "Jamal"];

console.log("Step 1 - full array:", raceWinners);

// Old way: index dhore ek ek kore
const firstWinnerOldWay = raceWinners[0];
const secondWinnerOldWay = raceWinners[1];
const thirdWinnerOldWay = raceWinners[2];
console.log("Step 2 - index way:", firstWinnerOldWay, secondWinnerOldWay, thirdWinnerOldWay);

// New way: destructuring, ek line-e
const [firstWinner, secondWinner, thirdWinner] = raceWinners;
console.log("Step 3 - destructured firstWinner :", firstWinner);
console.log("Step 3 - destructured secondWinner:", secondWinner);
console.log("Step 3 - destructured thirdWinner :", thirdWinner);

// Position matters, naam noy
const [goldMedal, silverMedal, bronzeMedal] = raceWinners;
console.log("Step 4 - same positions, new names:", goldMedal, silverMedal, bronzeMedal);

console.log("Step 5 - original array unchanged:", raceWinners);

// ---- OUTPUT ----
// (auto)

// ---- UTTOR (short answer) ----
// const [a, b, c] = array position onujayi value bosay, naam onujayi noy.
// Original array kono poriborton hoy na, sudhu copy kore variable-e dey.
