/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q06
   ============================================================= */

// ---- QUESTION ----
// Split an array into its first element and "everything else" using the rest
// element, and show what happens when there is nothing left over.

// ---- EXPLANATION ----
// ...restName inside a destructuring pattern collects every remaining element
// into a brand new array. It is always a real array, never undefined.
// If nothing is left, you get an empty array - that is why rest is safer to loop over
// than a possibly-undefined variable.
// Trap: the rest element must be LAST and cannot have a default; anything else
// is a SyntaxError, and a trailing comma after it is also illegal.

// ---- CODE ----
const enrolledStudents = ["Farhan", "Mitu", "Rifat", "Sadia"];

console.log("Step 1 - enrolledStudents:", enrolledStudents);

const [classLeader, ...remainingStudents] = enrolledStudents;
console.log("Step 2 - classLeader      :", classLeader);
console.log("Step 2 - remainingStudents:", remainingStudents);
console.log("Step 2 - is it a real array?", Array.isArray(remainingStudents));

// Rest can start after several named positions
const [firstStudent, secondStudent, ...laterStudents] = enrolledStudents;
console.log("Step 3 - first, second:", firstStudent, secondStudent);
console.log("Step 3 - laterStudents:", laterStudents);

// Nothing left over gives an empty array, not undefined
const [onlyStudent, ...nobodyElse] = ["Tanvir"];
console.log("Step 4 - onlyStudent:", onlyStudent);
console.log("Step 4 - nobodyElse :", nobodyElse, "length:", nobodyElse.length);

// Rest must be last - proving it with a runtime-parsed snippet
try {
  new Function("const [...everything, lastOne] = [1, 2, 3];");
} catch (err) {
  console.log("Step 5 - rest not last:", err.constructor.name);
}

// ---- OUTPUT ----
// Step 1 - enrolledStudents: [ 'Farhan', 'Mitu', 'Rifat', 'Sadia' ]
// Step 2 - classLeader      : Farhan
// Step 2 - remainingStudents: [ 'Mitu', 'Rifat', 'Sadia' ]
// Step 2 - is it a real array? true
// Step 3 - first, second: Farhan Mitu
// Step 3 - laterStudents: [ 'Rifat', 'Sadia' ]
// Step 4 - onlyStudent: Tanvir
// Step 4 - nobodyElse : [] length: 0
// Step 5 - rest not last: SyntaxError

// ---- ANSWER ----
// ...rest gathers the remaining elements into a new array, empty if none remain.
// It must be the final element of the pattern, otherwise it is a SyntaxError.
