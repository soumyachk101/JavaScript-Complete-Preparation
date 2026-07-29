/* =============================================================
   06-Functions / 02-parameters-arguments / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a parameter and an argument in JavaScript?

// ---- BEKKHA (Bangla) ----
// Parameter holo function define korar somoy jei naam gulo likhi -- eta ekta
// placeholder, function er nijer local variable.
// Argument holo function call korar somoy jei real value pathai.
// Common bug: log e interview te ba error message e "parameter" and "argument"
// gulie fela. Mone rakho -- Parameter = Placeholder (define time),
// Argument = Actual value (call time).

// ---- CODE ----
function greetStudent(studentName, courseName) {
  // studentName and courseName are PARAMETERS (placeholders)
  console.log("Inside function -> studentName is:", studentName);
  console.log("Inside function -> courseName is:", courseName);
  return studentName + " is learning " + courseName;
}

// "Soumya" and "JavaScript" are ARGUMENTS (real values sent at call time)
const greetingMessage = greetStudent("Soumya", "JavaScript");
console.log("Returned:", greetingMessage);

// Parameters are local -> they do not exist outside the function
console.log("typeof studentName outside function:", typeof studentName);

// Same function, different arguments -> parameters stay the same names
console.log("Returned:", greetStudent("Rahul", "Node.js"));

// How many parameters does the function declare?
console.log("greetStudent.length (declared parameters):", greetStudent.length);

// ---- OUTPUT ----
// Inside function -> studentName is: Soumya
// Inside function -> courseName is: JavaScript
// Returned: Soumya is learning JavaScript
// typeof studentName outside function: undefined
// Inside function -> studentName is: Rahul
// Inside function -> courseName is: Node.js
// Returned: Rahul is learning Node.js
// greetStudent.length (declared parameters): 2

// ---- UTTOR (short answer) ----
// Parameter = function define korar somoy er placeholder naam.
// Argument = function call korar somoy pathano actual value.
