/* =============================================================
   06-Functions / 07-recursion / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a recursive function that counts down from a given number and then prints a final message.

// ---- BEKKHA (Bangla) ----
// Countdown recursion er sob theke sohoj example: print koro, tarpor n-1 diye call koro.
// Base case: currentNumber 0 hole "Blast off" print kore return kore dey.
// Recursive case er age print kora mane number gulo boro theke chhoto asbe.
// WHY: ekhane clearly bojha jay ek ek ta call ek ekta step handle korche.
// Common bug: `currentNumber - 1` er bodole `currentNumber` pathano -> infinite recursion.

// ---- CODE ----
function countdownFrom(currentNumber) {
  if (currentNumber === 0) {
    console.log("Blast off!");
    return;
  }
  console.log("Counting down: " + currentNumber);
  countdownFrom(currentNumber - 1);
}

countdownFrom(5);

// ---- OUTPUT ----
// Counting down: 5
// Counting down: 4
// Counting down: 3
// Counting down: 2
// Counting down: 1
// Blast off!

// ---- UTTOR (short answer) ----
// Print kore n-1 diye call korle countdown pawa jay.
// Base case 0 te "Blast off" print kore recursion thamay.
