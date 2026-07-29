/* =============================================================
   07-Arrays / 01-array-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// Show that a const array can still be modified with push and index assignment,
// but reassigning the variable itself throws a TypeError (catch it and print it).

// ---- BEKKHA (Bangla) ----
// const mane "variable-er binding change kora jabe na", "data change kora jabe na" noy.
// Array-er khetre variable-e reference thake - oi reference lock, kintu je array-ke
// point korche tar bhitor purapuri change kora jay.
// Tai push, index set, length set shob-i cholbe const diyeo.
// Trap: notun array assign korte gele "Assignment to constant variable." TypeError ashe.
// Data-o lock korte chaile Object.freeze() lagbe, shudhu const jothesto noy.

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

// ---- UTTOR (short answer) ----
// const array mutate kora jay, kintu reassign korle TypeError.
// Data lock korte Object.freeze() lagbe.
