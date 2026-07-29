/* =============================================================
   07-Arrays / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Rotate an array left by k positions, and also right by k positions, without
// mutating the input. It must still work when k is larger than the array length,
// and when k is 0.

// ---- EXPLANATION ----
// A rotation is just a cut and a swap: to rotate left by k, take the slice from k
// onward and put the first k elements behind it.
// The important detail is that rotating by the length brings you back to the start,
// so only k % length actually matters. Rotating [1,2,3,4] by 6 is the same as by 2.
// Without that modulo, slice(6) returns an empty array and you get the input back
// unchanged, which looks like it worked but is wrong for any k > length.
// Rotating right by k is the same as rotating left by (length - k), so one function
// can do both. Guard the empty array first, because 5 % 0 is NaN.

// ---- CODE ----
function rotateLeft(itemList, positions) {
  if (itemList.length === 0) {
    return [];
  }
  const shift = ((positions % itemList.length) + itemList.length) % itemList.length;
  return [...itemList.slice(shift), ...itemList.slice(0, shift)];
}

function rotateRight(itemList, positions) {
  if (itemList.length === 0) {
    return [];
  }
  return rotateLeft(itemList, itemList.length - (positions % itemList.length));
}

const numbers = [1, 2, 3, 4, 5];
console.log("Step 1 - original ->", numbers);

console.log("Step 2 - rotateLeft by 2 ->", rotateLeft(numbers, 2));
console.log("Step 3 - rotateRight by 2 ->", rotateRight(numbers, 2));

console.log("Step 4 - k equals length, back to start ->", rotateLeft(numbers, 5));
console.log("Step 5 - k larger than length (7 behaves like 2) ->", rotateLeft(numbers, 7));
console.log("Step 6 - rotateRight with k = 12 (same as 2) ->", rotateRight(numbers, 12));

console.log("Step 7 - k = 0 is a plain copy ->", rotateLeft(numbers, 0));
console.log("Step 8 - negative k rotates the other way ->", rotateLeft(numbers, -1));

console.log("Step 9 - empty array ->", rotateLeft([], 3));
console.log("Step 10 - single element ->", rotateLeft(["only"], 99));

console.log("Step 11 - original never mutated ->", numbers);

// ---- OUTPUT ----
// Step 1 - original -> [ 1, 2, 3, 4, 5 ]
// Step 2 - rotateLeft by 2 -> [ 3, 4, 5, 1, 2 ]
// Step 3 - rotateRight by 2 -> [ 4, 5, 1, 2, 3 ]
// Step 4 - k equals length, back to start -> [ 1, 2, 3, 4, 5 ]
// Step 5 - k larger than length (7 behaves like 2) -> [ 3, 4, 5, 1, 2 ]
// Step 6 - rotateRight with k = 12 (same as 2) -> [ 4, 5, 1, 2, 3 ]
// Step 7 - k = 0 is a plain copy -> [ 1, 2, 3, 4, 5 ]
// Step 8 - negative k rotates the other way -> [ 5, 1, 2, 3, 4 ]
// Step 9 - empty array -> []
// Step 10 - single element -> [ 'only' ]
// Step 11 - original never mutated -> [ 1, 2, 3, 4, 5 ]

// ---- ANSWER ----
// Rotate left with [...list.slice(k), ...list.slice(0, k)] after reducing k with
// k % length, and rotate right by rotating left by (length - k).
