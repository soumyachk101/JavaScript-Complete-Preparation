/* =============================================================
   05-Loops / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Split an array into chunks of a given size.

// ---- BEKKHA (Bangla) ----
// Loop-er step-ke 1 er bodole chunkSize koro, ar protita bar slice()
// diye ek tukro kato. slice(start, end) end-ke BAD dey ar array-er
// baire cheye felle nije-i thik kore ney — tai sesh chunk choto holeo
// somossa nei. Trap: chunkSize 0 dile step 0 hoye infinite loop hobe,
// tai guard rakho.

// ---- CODE ----
function chunkArray(inputList, chunkSize) {
  if (chunkSize < 1) return [];
  const chunkList = [];
  for (let startIndex = 0; startIndex < inputList.length; startIndex += chunkSize) {
    chunkList.push(inputList.slice(startIndex, startIndex + chunkSize));
  }
  return chunkList;
}

const numberList = [1, 2, 3, 4, 5, 6, 7];

console.log("Size 3:", chunkArray(numberList, 3));
console.log("Size 2:", chunkArray(numberList, 2));
console.log("Size 0 (guard):", chunkArray(numberList, 0));

// ---- OUTPUT ----
// Size 3: [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7 ] ]
// Size 2: [ [ 1, 2 ], [ 3, 4 ], [ 5, 6 ], [ 7 ] ]
// Size 0 (guard): []

// ---- UTTOR (short answer) ----
// Loop-er step = chunkSize ar slice() diye kato; chunkSize 0 guard koro.
