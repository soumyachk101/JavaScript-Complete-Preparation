/* =============================================================
   05-Loops / 06-nested-loops / Q08
   ============================================================= */

// ---- QUESTION ----
// Implement bubble sort with nested loops and explain each pass.

// ---- EXPLANATION ----
// On each pass, adjacent elements are compared, and the bigger one is moved
// to the right. After one pass finishes, the largest element ends up at the
// very end. That's why the inner loop's condition has "- passNumber" —
// elements already in their correct place don't need to be checked again.

// ---- CODE ----
function bubbleSort(inputList) {
  const sortedList = [...inputList];        // keeping the original unchanged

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
console.log("answer:", bubbleSort(originalList));
console.log("original unchanged:", originalList);

// ---- OUTPUT ----
// pass 1 ->  2 5 1 9
// pass 2 ->  2 1 5 9
// pass 3 ->  1 2 5 9
// answer: [ 1, 2, 5, 9 ]
// original unchanged: [ 5, 2, 9, 1 ]

// ---- ANSWER ----
// Compare adjacent elements and swap; each pass puts one element in its final place.
