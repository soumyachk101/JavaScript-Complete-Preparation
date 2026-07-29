/* =============================================================
   05-Loops / 02-while-loop / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you convert a decimal number to binary using a while loop?

// ---- EXPLANATION ----
// Divide the number by 2 over and over. Each remainder is one binary digit,
// produced from the lowest bit upward, so the digits are collected in reverse
// order and the result is built by adding each new digit to the front.
// The loop runs while the number is still greater than zero, which is why a
// while loop suits it — the digit count is not known before you start.
// Zero needs a special case, because the loop body never runs for it.

// ---- CODE ----
function toBinaryString(decimalNumber) {
  if (decimalNumber === 0) {
    return "0";
  }

  let remainingValue = decimalNumber;
  let binaryText = "";

  while (remainingValue > 0) {
    const currentBit = remainingValue % 2;
    binaryText = currentBit + binaryText;
    remainingValue = Math.floor(remainingValue / 2);
    console.log("  bit:", currentBit, "| remainingValue:", remainingValue);
  }

  return binaryText;
}

console.log("13 in binary:", toBinaryString(13));
console.log("0 in binary:", toBinaryString(0));
console.log("check against toString(2):", (13).toString(2));

// ---- OUTPUT ----
//   bit: 1 | remainingValue: 6
//   bit: 0 | remainingValue: 3
//   bit: 1 | remainingValue: 1
//   bit: 1 | remainingValue: 0
// 13 in binary: 1101
// 0 in binary: 0
// check against toString(2): 1101

// ---- ANSWER ----
// Repeatedly take remainingValue % 2 as a bit and halve the number with
// Math.floor, prepending each bit until the value reaches zero.
