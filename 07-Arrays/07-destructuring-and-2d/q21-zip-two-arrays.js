/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q21
   ============================================================= */

// ---- QUESTION ----
// Zip two arrays into an array of pairs, and decide what should happen when the
// two arrays are not the same length.

// ---- EXPLANATION ----
// Zipping walks both arrays by the same index and puts matching items into a pair.
// JavaScript has no built-in zip, so map() over one array and read the other by index.
// If you map over the FIRST array and it is longer, the extra pairs get undefined;
// mapping over the shorter one instead silently drops the extra items.
// Trap: pick the length deliberately - Math.min to truncate, Math.max to pad -
// because "whichever array I happened to map over" is not a real decision.

// ---- CODE ----
const studentNames = ["Rimi", "Sabbir", "Tanha"];
const studentGrades = [88, 74, 95];

const zippedPairs = studentNames.map(function (currentName, currentIndex) {
  return [currentName, studentGrades[currentIndex]];
});
console.log("Step 1 - zippedPairs:", zippedPairs);

// Pairs are easy to consume with destructuring
for (const [studentName, studentGrade] of zippedPairs) {
  console.log("  " + studentName + " scored " + studentGrade);
}

// Pairs go straight into an object
console.log("Step 2 - as an object:", Object.fromEntries(zippedPairs));

// Unequal lengths - truncate to the shorter array
const shortGrades = [88, 74];
const truncatedZip = Array.from({ length: Math.min(studentNames.length, shortGrades.length) },
  function (unusedValue, currentIndex) {
    return [studentNames[currentIndex], shortGrades[currentIndex]];
  });
console.log("Step 3 - truncated zip:", truncatedZip);

// Unequal lengths - pad to the longer array with a chosen filler
const paddedZip = Array.from({ length: Math.max(studentNames.length, shortGrades.length) },
  function (unusedValue, currentIndex) {
    const gradeValue = currentIndex < shortGrades.length ? shortGrades[currentIndex] : "no grade";
    return [studentNames[currentIndex], gradeValue];
  });
console.log("Step 4 - padded zip:", paddedZip);

// Unzipping is the same idea in reverse
const unzippedNames = zippedPairs.map(function (currentPair) {
  return currentPair[0];
});
console.log("Step 5 - unzipped names:", unzippedNames);

// ---- OUTPUT ----
// Step 1 - zippedPairs: [ [ 'Rimi', 88 ], [ 'Sabbir', 74 ], [ 'Tanha', 95 ] ]
//   Rimi scored 88
//   Sabbir scored 74
//   Tanha scored 95
// Step 2 - as an object: { Rimi: 88, Sabbir: 74, Tanha: 95 }
// Step 3 - truncated zip: [ [ 'Rimi', 88 ], [ 'Sabbir', 74 ] ]
// Step 4 - padded zip: [ [ 'Rimi', 88 ], [ 'Sabbir', 74 ], [ 'Tanha', 'no grade' ] ]
// Step 5 - unzipped names: [ 'Rimi', 'Sabbir', 'Tanha' ]

// ---- ANSWER ----
// Zip with map() plus the index, reading the second array as other[index].
// Choose Math.min to truncate or Math.max plus a filler when lengths differ.
