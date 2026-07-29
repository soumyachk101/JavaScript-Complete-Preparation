/* =============================================================
   07-Arrays / 02-add-and-remove / Q06
   ============================================================= */

// ---- QUESTION ----
// Call pop() and shift() on an empty task list and show what they return.
// Then show why using that result directly can crash your program.

// ---- BEKKHA (Bangla) ----
// Empty array-e pop() ba shift() korle error hoy na, sudhu undefined return kore.
// Length age theke-i 0, tai negative hoy na - 0-i thake.
// Trap: undefined-er upor .toUpperCase() dile TypeError khay, tai check kora lage.
// Safe way holo age array.length check kora, ba result-ke if diye guard kora.
// Loop-e queue khali kore felar somoy ei check ta na thakle program crash kore.

// ---- CODE ----
const taskQueue = [];
console.log("Start taskQueue ->", taskQueue, "length ->", taskQueue.length);

const poppedTask = taskQueue.pop();
const shiftedTask = taskQueue.shift();

console.log("pop() on empty returned ->", poppedTask);
console.log("shift() on empty returned ->", shiftedTask);
console.log("length is still ->", taskQueue.length);

try {
  console.log("Trying to use it ->", poppedTask.toUpperCase());
} catch (err) {
  console.log("Caught error ->", err.message);
}

const safeTask = taskQueue.length > 0 ? taskQueue.pop() : "no-task";
console.log("Safe fallback value ->", safeTask);

// ---- OUTPUT ----
// Start taskQueue -> [] length -> 0
// pop() on empty returned -> undefined
// shift() on empty returned -> undefined
// length is still -> 0
// Caught error -> Cannot read properties of undefined (reading 'toUpperCase')
// Safe fallback value -> no-task

// ---- UTTOR (short answer) ----
// Khali array-e pop/shift undefined dey, error dey na, length 0-i thake.
// Result use korar age length check korun na hole TypeError khaben.
