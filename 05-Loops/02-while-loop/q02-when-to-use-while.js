/* =============================================================
   05-Loops / 02-while-loop / Q02
   ============================================================= */

// ---- QUESTION ----
// When should you choose `while` over `for`?

// ---- BEKKHA (Bangla) ----
// Niyom sohoj:
//   koto bar cholbe JANA  -> for   (array ghorano, 1 theke 10)
//   kokhon thambe jana NEI -> while (user input, queue khali na hoya porjonto)
// Niche ekta queue process kora holo — koyta item ache seta age theke jana nei.

// ---- CODE ----
const taskQueue = ["email pathao", "report banao", "backup nao"];

while (taskQueue.length > 0) {
  const currentTask = taskQueue.shift();   // prothom item ber kore ney
  console.log("kaj cholche:", currentTask, "| baki:", taskQueue.length);
}

console.log("sob kaj sesh");

// ---- OUTPUT ----
// kaj cholche: email pathao | baki: 2
// kaj cholche: report banao | baki: 1
// kaj cholche: backup nao | baki: 0
// sob kaj sesh

// ---- UTTOR (short answer) ----
// Count jana thakle for, sesh kobe jana na thakle while.
