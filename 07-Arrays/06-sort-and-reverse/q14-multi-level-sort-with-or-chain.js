/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you sort by one field and then break the ties with a second field,
// using the || chain of comparators?

// ---- EXPLANATION ----
// Each comparator returns 0 when the two records tie on that field, and 0 is falsy.
// So (firstRule || secondRule) evaluates the second rule only when the first says
// "these two are equal" - which is exactly what a tie-breaker means.
// You can chain as many levels as you like, in priority order, left to right.
// Trap 1: -0 is falsy too, but so is 0, so both fall through correctly; only a real
// non-zero result stops the chain.
// Trap 2: localeCompare can return -1 / 0 / 1, and 0 is falsy there too, so text
// and numeric rules mix freely in the same chain.

// ---- CODE ----
const students = [
  { name: "Zara", grade: "A", marks: 91 },
  { name: "Aman", grade: "B", marks: 78 },
  { name: "Bhavna", grade: "A", marks: 91 },
  { name: "Chirag", grade: "A", marks: 95 },
  { name: "Divya", grade: "B", marks: 84 },
];

const showStudents = function (list) {
  return list.map(function (student) {
    return student.grade + "/" + student.marks + "/" + student.name;
  });
};

console.log("Step 1 - original students ->", showStudents(students));

const byGradeOnly = [...students].sort(function (firstStudent, secondStudent) {
  return firstStudent.grade.localeCompare(secondStudent.grade);
});
console.log("Step 2 - grade only, ties left as they were ->", showStudents(byGradeOnly));

const byGradeThenMarks = [...students].sort(function (firstStudent, secondStudent) {
  return firstStudent.grade.localeCompare(secondStudent.grade)
    || secondStudent.marks - firstStudent.marks;
});
console.log("Step 3 - grade, then marks high to low ->", showStudents(byGradeThenMarks));

const byGradeThenMarksThenName = [...students].sort(function (firstStudent, secondStudent) {
  return firstStudent.grade.localeCompare(secondStudent.grade)
    || secondStudent.marks - firstStudent.marks
    || firstStudent.name.localeCompare(secondStudent.name);
});
console.log("Step 4 - plus name as the final tie-breaker ->", showStudents(byGradeThenMarksThenName));

console.log("Step 5 - why it works: 0 is falsy ->", Boolean(0), "and -3 is truthy ->", Boolean(-3));

// ---- OUTPUT ----
// Step 1 - original students -> [
//   'A/91/Zara',
//   'B/78/Aman',
//   'A/91/Bhavna',
//   'A/95/Chirag',
//   'B/84/Divya'
// ]
// Step 2 - grade only, ties left as they were -> [
//   'A/91/Zara',
//   'A/91/Bhavna',
//   'A/95/Chirag',
//   'B/78/Aman',
//   'B/84/Divya'
// ]
// Step 3 - grade, then marks high to low -> [
//   'A/95/Chirag',
//   'A/91/Zara',
//   'A/91/Bhavna',
//   'B/84/Divya',
//   'B/78/Aman'
// ]
// Step 4 - plus name as the final tie-breaker -> [
//   'A/95/Chirag',
//   'A/91/Bhavna',
//   'A/91/Zara',
//   'B/84/Divya',
//   'B/78/Aman'
// ]
// Step 5 - why it works: 0 is falsy -> false and -3 is truthy -> true

// ---- ANSWER ----
// Chain the rules with ||: a 0 from one rule is falsy, so the next rule runs only
// for records that tie. Order the rules by priority, left to right.
