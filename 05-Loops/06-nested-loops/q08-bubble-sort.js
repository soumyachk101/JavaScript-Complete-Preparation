/* =============================================================
   05-Loops / 06-nested-loops / Q08
   ============================================================= */

// ---- QUESTION ----
// Implement bubble sort with nested loops and explain each pass.

// ---- BEKKHA (Bangla) ----
// Prottek pass-e pasapashi duita element compare kore, boro-take dane
// pathai. Ek pass sesh hole sobcheye boro element sob-shese chole jay.
// Tai inner loop-er condition-e "- passNumber" — je gulo already thik jaygay
// chole geche segulo ar dekhar dorkar nei.

// ---- CODE ----
function bubbleSort(inputList) {
  const sortedList = [...inputList];        // original ochol rakhchi

  for (let passNumber = 0; passNumber < sortedList.length - 1; passNumber++) {
    for (let index = 0; index < sortedList.length - 1 - passNumber; index++) {
      if (sortedList[index] > sortedList[index + 1]) {
        [sortedList[index], sortedList[index + 1]] =
          [sortedList[index + 1], sortedList[index]];
      }
    }
    console.log("pass", passNumber + 1, "-> ", sortedList.join(" "));
  }

  return sortedList;
}

const originalList = [5, 2, 9, 1];
console.log("uttor:", bubbleSort(originalList));
console.log("original ochol:", originalList);

// ---- OUTPUT ----
// pass 1 ->  2 5 1 9
// pass 2 ->  2 1 5 9
// pass 3 ->  1 2 5 9
// uttor: [ 1, 2, 5, 9 ]
// original ochol: [ 5, 2, 9, 1 ]

// ---- UTTOR (short answer) ----
// Pasapashi compare kore swap koro; prottek pass-e ekta element thik jaygay boshe.
