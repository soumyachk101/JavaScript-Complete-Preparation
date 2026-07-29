/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the constructor method and when does it run?

// ---- EXPLANATION ----
// The constructor is a special method that runs automatically when you create an
// instance with new. Its job is to receive the starting values and store them on
// the new object using this.
// You never call it by name yourself -> new does that for you.
// A common trap is forgetting to assign the parameters to this, in which case the
// values are received and then thrown away when the constructor ends.

// ---- CODE ----
class Student {
  constructor(studentName, enrolledCourse) {
    console.log("constructor is running for:", studentName);
    this.studentName = studentName;
    this.enrolledCourse = enrolledCourse;
  }
}

const firstStudent = new Student("Soumya", "JavaScript");
console.log("stored name:", firstStudent.studentName);
console.log("stored course:", firstStudent.enrolledCourse);
console.log("the instance itself:", firstStudent);

// ---- OUTPUT ----
// constructor is running for: Soumya
// stored name: Soumya
// stored course: JavaScript
// the instance itself: Student { studentName: 'Soumya', enrolledCourse: 'JavaScript' }

// ---- ANSWER ----
// The constructor runs once per new call and copies the arguments onto the new
// object through this.
