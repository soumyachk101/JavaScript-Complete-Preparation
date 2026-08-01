/* =============================================================
   03-Operators / 03-comparison / Q21
   ============================================================= */

// ---- QUESTION ----
// What must a sort comparator return, and how do you sort by several fields?

// ---- EXPLANATION ----
// A comparator receives two elements and must return a negative number if the
// first comes earlier, a positive number if it comes later, and 0 if the order
// does not matter.
// Returning a boolean is the classic mistake: true becomes 1 and false becomes 0,
// so "earlier" is never expressed and the order comes out wrong.
// For multi-field sorting, return the first non-zero comparison and fall through
// to the next field on a tie - the || operator does this neatly.
// Modern sort is stable, so equal elements keep their original relative order.

// ---- CODE ----
const employeeList = [
  { fullName: "Ada", department: "eng", salary: 120 },
  { fullName: "Grace", department: "eng", salary: 150 },
  { fullName: "Alan", department: "ops", salary: 120 },
  { fullName: "Edsger", department: "eng", salary: 120 },
];

const nameOf = (person) => person.fullName;

// Wrong way: a boolean comparator.
const booleanSorted = [...employeeList].sort((left, right) => left.salary > right.salary);
console.log("boolean comparator:", booleanSorted.map(nameOf));

// Right way: return a number.
const salarySorted = [...employeeList].sort((left, right) => left.salary - right.salary);
console.log("numeric comparator:", salarySorted.map(nameOf));

// Strings need localeCompare, not subtraction.
const nameSorted = [...employeeList].sort((left, right) => left.fullName.localeCompare(right.fullName));
console.log("by name           :", nameSorted.map(nameOf));

// Multi-field: department ascending, then salary descending, then name.
const multiSorted = [...employeeList].sort(
  (left, right) =>
    left.department.localeCompare(right.department) ||
    right.salary - left.salary ||
    left.fullName.localeCompare(right.fullName)
);
console.log("dept, salary, name:", multiSorted.map((person) => person.department + "/" + person.salary + "/" + person.fullName));

// Stability: equal salaries keep their input order.
const stableSorted = [...employeeList].sort((left, right) => left.salary - right.salary);
console.log("stable order      :", stableSorted.filter((person) => person.salary === 120).map(nameOf));

// ---- OUTPUT ----
// boolean comparator: [ 'Ada', 'Grace', 'Alan', 'Edsger' ]
// numeric comparator: [ 'Ada', 'Alan', 'Edsger', 'Grace' ]
// by name           : [ 'Ada', 'Alan', 'Edsger', 'Grace' ]
// dept, salary, name: [ 'eng/150/Grace', 'eng/120/Ada', 'eng/120/Edsger', 'ops/120/Alan' ]
// stable order      : [ 'Ada', 'Alan', 'Edsger' ]

// ---- ANSWER ----
// A comparator must return a negative, zero or positive NUMBER; chain fields
// with || to break ties.
