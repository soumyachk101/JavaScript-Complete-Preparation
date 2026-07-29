/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you implement your own filter using a predicate callback, and why must the callback return a boolean?

// ---- EXPLANATION ----
// filter's callback is called a predicate - its job is only to say true/false.
// If true, the element goes into the new array, if false, it's dropped. Length is smaller or equal.
// Common bug: returning a value from filter's callback (like price * 2) - then
// it's checked as truthy/falsy and 0 or "" get dropped, which is hard to notice.
// Another bug: thinking filter's result is the original array - filter gives a new array.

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
// passing scores (>= 60): [ 82, 67, 91 ]
// original scoreList unchanged: [ 45, 82, 67, 91, 30 ]
// activeStudentNames: [ 'Soumya', 'Karim' ]
// wrong predicate returning the number itself: [ 1, 2, 3 ]
// correct predicate returning a boolean: [ 0, 1, 2, 3 ]
// built-in filter matches ours: true

// ---- ANSWER ----
// filter's callback says true/false, the element is kept only when it's true.
// If a value is returned instead of a boolean, 0 or "" silently get dropped.
