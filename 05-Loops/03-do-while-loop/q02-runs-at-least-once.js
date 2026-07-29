/* =============================================================
   05-Loops / 03-do-while-loop / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the key difference between `while` and `do-while`?

// ---- BEKKHA (Bangla) ----
// while  -> age check, pore kaj. Condition false hole ek bar-o cholé na.
// do-while -> age kaj, pore check. Onto EK BAR cholbei.
// Niche duito loop-e eki false condition — parthokko sposhto.

// ---- CODE ----
let counterForWhile = 0;
let whileRunCount = 0;

while (counterForWhile > 5) {
  whileRunCount++;
}

let counterForDoWhile = 0;
let doWhileRunCount = 0;

do {
  doWhileRunCount++;
} while (counterForDoWhile > 5);

console.log("while chollo:", whileRunCount, "bar");
console.log("do-while chollo:", doWhileRunCount, "bar");

// ---- OUTPUT ----
// while chollo: 0 bar
// do-while chollo: 1 bar

// ---- UTTOR (short answer) ----
// do-while onto ek bar chalabei, karon condition pore check hoy.
