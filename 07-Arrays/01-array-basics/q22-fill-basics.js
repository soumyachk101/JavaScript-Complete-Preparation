/* =============================================================
   07-Arrays / 01-array-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// Use fill() to set every element of an array to the same value, and show that
// fill() changes the original array and also fills holes.

// ---- BEKKHA (Bangla) ----
// fill(value) array-er shob index-e ek-i value bosiye dey.
// Eta mutating method - notun array dey na, purano array-tai bodle dey ar
// sei same array return kore, tai chain kora jay.
// Boro subidha: fill() hole-o bhorat kore, tai new Array(4).fill(0) ekdom valid
// pattern - eta diye default value wala array banano jay.
// Trap: object diye fill korle protita index-e ek-i reference boshe,
// mane ek jaygay change korle shob jaygay dekha jay.

// ---- CODE ----
const attendanceFlags = [true, true, true];
const filledResult = attendanceFlags.fill(false);

console.log("attendanceFlags ->", attendanceFlags);
console.log("fill returned same array ->", filledResult === attendanceFlags);

const defaultScores = new Array(4).fill(0);
console.log("new Array(4).fill(0) ->", defaultScores);
console.log("real keys ->", Object.keys(defaultScores));

const sharedRows = new Array(3).fill({ totalPrice: 0 });
sharedRows[0].totalPrice = 500;
console.log("shared object trap ->", sharedRows);

// ---- OUTPUT ----
// attendanceFlags -> [ false, false, false ]
// fill returned same array -> true
// new Array(4).fill(0) -> [ 0, 0, 0, 0 ]
// real keys -> [ '0', '1', '2', '3' ]
// shared object trap -> [ { totalPrice: 500 }, { totalPrice: 500 }, { totalPrice: 500 } ]

// ---- UTTOR (short answer) ----
// fill() original array-ke bodlay ar hole-o bhorat kore.
// Object diye fill korle shob index ek-i reference share kore.
