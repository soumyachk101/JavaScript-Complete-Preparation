/* =============================================================
   07-Arrays / 02-add-and-remove / Q07
   ============================================================= */

// ---- QUESTION ----
// Explain conceptually why shift() and unshift() are slower than push() and pop(),
// by counting how many items have to be re-indexed in each case.

// ---- EXPLANATION ----
// Every item in an array has an index, starting at 0.
// push/pop only work at the END, so no other item's index changes -> O(1).
// shift/unshift work at the FRONT, so all the other items have to shift over by one position -> O(n).
// With 1000 items, calling shift() means 999 of them need to be re-indexed - that's why it's slow.
// In this demo we manually count how many items had to move.
// Note: measuring actual time varies from machine to machine, so counting is the clearest proof.

// ---- CODE ----
function countReindexForShift(itemCount) {
  // shift(): every item at index 1..n-1 has to move one position to the left
  let moveCount = 0;
  for (let position = 1; position < itemCount; position++) {
    moveCount++;
  }
  return moveCount;
}

function countReindexForPop() {
  // pop(): just frees up the last slot, nothing needs to move
  return 0;
}

const smallListSize = 5;
const bigListSize = 1000;

console.log("List size ->", smallListSize);
console.log("  pop()   re-index moves ->", countReindexForPop());
console.log("  shift() re-index moves ->", countReindexForShift(smallListSize));

console.log("List size ->", bigListSize);
console.log("  pop()   re-index moves ->", countReindexForPop());
console.log("  shift() re-index moves ->", countReindexForShift(bigListSize));

const numberList = [10, 20, 30, 40];
console.log("Before shift ->", numberList, "index of 40 ->", numberList.indexOf(40));
numberList.shift();
console.log("After shift  ->", numberList, "index of 40 ->", numberList.indexOf(40));
console.log("Proof -> every surviving item got a new index");

// ---- OUTPUT ----
// List size -> 5
//   pop()   re-index moves -> 0
//   shift() re-index moves -> 4
// List size -> 1000
//   pop()   re-index moves -> 0
//   shift() re-index moves -> 999
// Before shift -> [ 10, 20, 30, 40 ] index of 40 -> 3
// After shift  -> [ 20, 30, 40 ] index of 40 -> 2
// Proof -> every surviving item got a new index

// ---- ANSWER ----
// push/pop are O(1) because they only work at the end; shift/unshift are O(n) because all the other items need re-indexing.
// Repeatedly calling shift on a large array causes very poor performance.
