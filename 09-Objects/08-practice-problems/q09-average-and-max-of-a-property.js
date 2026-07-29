/* =============================================================
   09-Objects / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write functions that return the average of a property and the object holding its maximum value.

// ---- EXPLANATION ----
// The average is the sum divided by the length, so an empty array must be
// handled first or you get NaN from dividing 0 by 0.
// For the maximum, Math.max only returns the number — to get the whole object
// back you compare items inside reduce and keep the winner.
// Math.max() with no arguments returns -Infinity, another reason to guard the
// empty case.

// ---- CODE ----
function averageOf(itemList, keyName) {
  if (itemList.length === 0) return 0;
  const total = itemList.reduce((runningTotal, currentItem) => runningTotal + currentItem[keyName], 0);
  return total / itemList.length;
}

function maxItemBy(itemList, keyName) {
  return itemList.reduce((bestItem, currentItem) =>
    currentItem[keyName] > bestItem[keyName] ? currentItem : bestItem
  );
}

const studentList = [
  { studentName: "Soumya", marks: 88 },
  { studentName: "Rahul", marks: 74 },
  { studentName: "Priya", marks: 95 },
];

console.log("average marks =", averageOf(studentList, "marks"));
console.log("average of empty list =", averageOf([], "marks"));
console.log("highest scorer =", maxItemBy(studentList, "marks").studentName);
console.log("highest marks only =", Math.max(...studentList.map((student) => student.marks)));

// ---- OUTPUT ----
// average marks = 85.66666666666667
// average of empty list = 0
// highest scorer = Priya
// highest marks only = 95

// ---- ANSWER ----
// Divide the reduce sum by the length after guarding the empty case; use reduce to keep the whole max object.
