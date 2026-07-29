/* =============================================================
   05-Loops / 08-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Rotate an array to the right by k positions.

// ---- EXPLANATION ----
// The clearest approach: use slice to separate the last k elements from
// the front part, then join them in swapped order. Trap: k could be
// larger than the array's length, so do k % length first. If doing it
// with a loop, you could pop() and unshift(), but unshift moves every
// element each time — so it's slow.

// ---- CODE ----
function rotateRight(inputList, shiftCount) {
  const effectiveShift = shiftCount % inputList.length;
  return [...inputList.slice(-effectiveShift), ...inputList.slice(0, -effectiveShift)];
}

const numberList = [1, 2, 3, 4, 5];

console.log("Original:", numberList);
console.log("shift right by 2:", rotateRight(numberList, 2));
console.log("shift right by 7 (7 % 5 = 2):", rotateRight(numberList, 7));

// Using a loop
const loopList = [...numberList];
for (let stepCount = 0; stepCount < 2; stepCount++) {
  loopList.unshift(loopList.pop());
}
console.log("using a loop:", loopList);

// ---- OUTPUT ----
// Original: [ 1, 2, 3, 4, 5 ]
// shift right by 2: [ 4, 5, 1, 2, 3 ]
// shift right by 7 (7 % 5 = 2): [ 4, 5, 1, 2, 3 ]
// using a loop: [ 4, 5, 1, 2, 3 ]

// ---- ANSWER ----
// Do k % length first, then join the two slice() pieces in swapped order.
