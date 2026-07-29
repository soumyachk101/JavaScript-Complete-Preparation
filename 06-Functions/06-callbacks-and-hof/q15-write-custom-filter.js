/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you implement your own filter using a predicate callback, and why must the callback return a boolean?

// ---- BEKKHA (Bangla) ----
// filter er callback ke predicate bole - tar kaj sudhu true/false bola.
// true hole element notun array te jay, false hole bad pore. Length choto ba same hoy.
// Common bug: filter er callback e value return kore deoa (jemon price * 2) - tokhon
// truthy/falsy hisebe check hoy ar 0 ba "" bad pore jay, jeta bujhtei parbe na.
// Aro ekta bug: filter er result ke original array mone kora - filter notun array dey.

// ---- CODE ----
function customFilter(inputArray, predicateCallback) {
  const resultArray = [];
  for (let currentIndex = 0; currentIndex < inputArray.length; currentIndex += 1) {
    const currentElement = inputArray[currentIndex];
    if (predicateCallback(currentElement, currentIndex, inputArray)) {
      resultArray.push(currentElement);
    }
  }
  return resultArray;
}

const scoreList = [45, 82, 67, 91, 30];
console.log("passing scores (>= 60):", customFilter(scoreList, (singleScore) => singleScore >= 60));
console.log("original scoreList unchanged:", scoreList);

const studentList = [
  { studentName: "Soumya", isActive: true },
  { studentName: "Rahim", isActive: false },
  { studentName: "Karim", isActive: true }
];
const activeStudentNames = customFilter(studentList, (singleStudent) => singleStudent.isActive)
  .map((singleStudent) => singleStudent.studentName);
console.log("activeStudentNames:", activeStudentNames);

// truthy trap: returning a value instead of a boolean
const mixedNumberList = [0, 1, 2, 3];
console.log("wrong predicate returning the number itself:", customFilter(mixedNumberList, (n1) => n1));
console.log("correct predicate returning a boolean:", customFilter(mixedNumberList, (numberValue) => numberValue >= 0));

console.log("built-in filter matches ours:", JSON.stringify(scoreList.filter((s) => s >= 60)) === JSON.stringify(customFilter(scoreList, (s) => s >= 60)));

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// filter er callback true/false bole, true holei element rakha hoy.
// Boolean na diye value dile 0 ba "" chup chap bad pore jabe.
