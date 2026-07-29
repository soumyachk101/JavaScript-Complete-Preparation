/* =============================================================
   06-Functions / 02-parameters-arguments / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a parameter and an argument in JavaScript?

// ---- EXPLANATION ----
// A parameter is the name written when defining a function - it's a
// placeholder, the function's own local variable.
// An argument is the real value sent when calling the function.
// Common mistake: mixing up "parameter" and "argument" in interviews or error
// messages. Remember - Parameter = Placeholder (at define time),
// Argument = Actual value (at call time).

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

// ---- ANSWER ----
// Parameter = the placeholder name used when defining a function.
// Argument = the actual value sent when calling the function.
