/* =============================================================
   05-Loops / 08-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Rotate an array to the right by k positions.

// ---- BEKKHA (Bangla) ----
// Sob theke porishkar upay: slice diye sesh k-ta tukro ar samner tukro
// alada koro, tarpor ulta kore jog koro. Trap: k array-er length theke
// boro hote pare, tai age k % length koro. Loop diye korte chaile pop()
// kore unshift() korte paro, kintu unshift protibar sob element sorai —
// tai eta slow.

// ---- CODE ----
function rotateRight(inputList, shiftCount) {
  const effectiveShift = shiftCount % inputList.length;
  return [...inputList.slice(-effectiveShift), ...inputList.slice(0, -effectiveShift)];
}

const numberList = [1, 2, 3, 4, 5];

console.log("Original:", numberList);
console.log("2 ghor dane:", rotateRight(numberList, 2));
console.log("7 ghor dane (7 % 5 = 2):", rotateRight(numberList, 7));

// Loop diye
const loopList = [...numberList];
for (let stepCount = 0; stepCount < 2; stepCount++) {
  loopList.unshift(loopList.pop());
}
console.log("Loop diye:", loopList);

// ---- OUTPUT ----
// Original: [ 1, 2, 3, 4, 5 ]
// 2 ghor dane: [ 4, 5, 1, 2, 3 ]
// 7 ghor dane (7 % 5 = 2): [ 4, 5, 1, 2, 3 ]
// Loop diye: [ 4, 5, 1, 2, 3 ]

// ---- UTTOR (short answer) ----
// Age k % length koro, tarpor slice diye duita tukro ulta kore jog koro.
