/* =============================================================
   15-Classes-OOP / 01-class-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// Are two instances built from the same class connected to each other in any way?

// ---- EXPLANATION ----
// Each `new` call produces a separate object with its own set of properties.
// Changing a property on one instance never touches another instance.
// Even an array or object created inside the constructor is rebuilt per instance,
// so the instances do not share that array.
// The trap is assuming the class keeps one shared copy of the constructor data ->
// only values written on the class itself are shared, not constructor assignments.

// ---- CODE ----
class StudentProfile {
  constructor(studentName) {
    this.studentName = studentName;
    this.enrolledCourses = [];
  }
}

const firstStudent = new StudentProfile("Ananya");
const secondStudent = new StudentProfile("Rahul");

firstStudent.studentName = "Ananya Sen";
firstStudent.enrolledCourses.push("JavaScript");

console.log("first student name:", firstStudent.studentName);
console.log("second student name is untouched:", secondStudent.studentName);
console.log("first student courses:", firstStudent.enrolledCourses);
console.log("second student courses stay empty:", secondStudent.enrolledCourses);
console.log("do the two instances share one array?", firstStudent.enrolledCourses === secondStudent.enrolledCourses);

// ---- OUTPUT ----
// first student name: Ananya Sen
// second student name is untouched: Rahul
// first student courses: [ 'JavaScript' ]
// second student courses stay empty: []
// do the two instances share one array? false

// ---- ANSWER ----
// Instances are fully independent: every `new` call rebuilds the properties, so
// editing one instance leaves the others unchanged.
