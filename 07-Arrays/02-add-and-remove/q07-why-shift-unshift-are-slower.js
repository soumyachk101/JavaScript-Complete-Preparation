/* =============================================================
   07-Arrays / 02-add-and-remove / Q07
   ============================================================= */

// ---- QUESTION ----
// Explain conceptually why shift() and unshift() are slower than push() and pop(),
// by counting how many items have to be re-indexed in each case.

// ---- BEKKHA (Bangla) ----
// Array-e protita item-er ekta index thake, 0 theke suru.
// push/pop sudhu SESH-e kaj kore, tai onno kono item-er index change hoy na -> O(1).
// shift/unshift samne kaj kore, tai baki SOB item-ke ek ghor sore boste hoy -> O(n).
// 1000 item thakle shift() korle 999 tar index notun kore boshate hoy - tai slow.
// Ei demo-te amra hate count kore dekhachhi koyta item-ke sorte holo.
// Note: time nite gele machine-e machine-e alada ashe, tai count-i shob cheye clear proof.

// ---- CODE ----
function countReindexForShift(itemCount) {
  // shift(): index 1..n-1 protita item ke ek ghor bame ante hoy
  let moveCount = 0;
  for (let position = 1; position < itemCount; position++) {
    moveCount++;
  }
  return moveCount;
}

function countReindexForPop() {
  // pop(): sudhu sesh slot ta chhere dey, kauke sorte hoy na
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

// ---- UTTOR (short answer) ----
// push/pop O(1) karon sudhu sesh-e kaj kore; shift/unshift O(n) karon baki sob item re-index korte hoy.
// Boro array-e barbar shift korle performance khub kharap hoy.
