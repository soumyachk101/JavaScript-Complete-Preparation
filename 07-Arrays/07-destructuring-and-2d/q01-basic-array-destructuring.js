/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q01
   ============================================================= */

// ---- QUESTION ----
// Take an array of three race winners and pull each name into its own named
// variable, first using index access and then using array destructuring.

// ---- EXPLANATION ----
// Array destructuring means unpacking an array's elements by position
// into separate named variables. Writing [ ] on the left tells JS to understand
// "this is an array pattern", so it isn't creating an array, it's unpacking one.
// Order is everything: the first variable gets index 0, the second gets index 1.
// Trap: names don't matter, only POSITION matters.

// ---- CODE ----
const raceWinners = ["Rahim", "Karim", "Jamal"];

console.log("Step 1 - full array:", raceWinners);

// Old way: taking index by index one at a time
const firstWinnerOldWay = raceWinners[0];
const secondWinnerOldWay = raceWinners[1];
const thirdWinnerOldWay = raceWinners[2];
console.log("Step 2 - index way:", firstWinnerOldWay, secondWinnerOldWay, thirdWinnerOldWay);

// New way: destructuring, in a single line
const [firstWinner, secondWinner, thirdWinner] = raceWinners;
console.log("Step 3 - destructured firstWinner :", firstWinner);
console.log("Step 3 - destructured secondWinner:", secondWinner);
console.log("Step 3 - destructured thirdWinner :", thirdWinner);

// Position matters, not the name
const [goldMedal, silverMedal, bronzeMedal] = raceWinners;
console.log("Step 4 - same positions, new names:", goldMedal, silverMedal, bronzeMedal);

console.log("Step 5 - original array unchanged:", raceWinners);

// ---- OUTPUT ----
// Step 1 - full array: [ 'Rahim', 'Karim', 'Jamal' ]
// Step 2 - index way: Rahim Karim Jamal
// Step 3 - destructured firstWinner : Rahim
// Step 3 - destructured secondWinner: Karim
// Step 3 - destructured thirdWinner : Jamal
// Step 4 - same positions, new names: Rahim Karim Jamal
// Step 5 - original array unchanged: [ 'Rahim', 'Karim', 'Jamal' ]

// ---- ANSWER ----
// const [a, b, c] = array assigns values by position, not by name.
// The original array is not changed at all, values are just copied into variables.
