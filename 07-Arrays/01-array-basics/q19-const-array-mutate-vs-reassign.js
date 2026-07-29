/* =============================================================
   07-Arrays / 01-array-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// Show that a const array can still be modified with push and index assignment,
// but reassigning the variable itself throws a TypeError (catch it and print it).

// ---- EXPLANATION ----
// const means "the variable's binding cannot change", not "the data cannot change".
// For an array, the variable holds a reference - that reference is locked, but whatever
// the array points to can be fully changed internally.
// So push, index assignment, and setting length all still work even with const.
// Trap: trying to assign a completely new array throws "Assignment to constant variable." TypeError.
// If you also want to lock the data, you need Object.freeze() - const alone isn't enough.

// ---- CODE ----
const studentNames = ["Karim", "Nusrat"];

studentNames.push("Rafi");
studentNames[0] = "Karim Uddin";
console.log("after mutation ->", studentNames);
console.log("length ->", studentNames.length);

try {
  studentNames = ["Totally", "New"];
} catch (err) {
  console.log("reassign error name ->", err.name);
  console.log("reassign error message ->", err.message);
}

console.log("array still ->", studentNames);

const frozenNames = Object.freeze(["Ali", "Bina"]);
console.log("frozen is frozen ->", Object.isFrozen(frozenNames));

// ---- OUTPUT ----
// after mutation -> [ 'Karim Uddin', 'Nusrat', 'Rafi' ]
// length -> 3
// reassign error name -> TypeError
// reassign error message -> Assignment to constant variable.
// array still -> [ 'Karim Uddin', 'Nusrat', 'Rafi' ]
// frozen is frozen -> true

// ---- ANSWER ----
// A const array can be mutated, but reassigning it throws a TypeError.
// To lock the data itself, use Object.freeze().
