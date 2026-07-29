/* =============================================================
   05-Loops / 07-array-loop-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How does chaining filter -> map -> reduce work, and what is the cost?

// ---- BEKKHA (Bangla) ----
// Protita method notun array return kore, tai dot diye ektar por ekta
// lagano jay — porte golper moto sohoj. Khoroch: protita step puro array
// ek bar ghore, mane 3 ta chain = 3 bar loop + 2 ta temporary array.
// Choto data-te kono somossa nei. Filter age rakho, tate porer step-e kom
// element ghurte hoy.

// ---- CODE ----
const orderList = [
  { orderId: 1, amountTaka: 500, isPaid: true },
  { orderId: 2, amountTaka: 900, isPaid: false },
  { orderId: 3, amountTaka: 300, isPaid: true },
];

const paidTotalTaka = orderList
  .filter((currentOrder) => currentOrder.isPaid)
  .map((currentOrder) => currentOrder.amountTaka)
  .reduce((runningTotal, currentAmount) => runningTotal + currentAmount, 0);

console.log("Paid order gulo:", orderList.filter((currentOrder) => currentOrder.isPaid).length);
console.log("Paid total taka:", paidTotalTaka);

// Ek pass-e ekoi kaj
const singlePassTotal = orderList.reduce(
  (runningTotal, currentOrder) => (currentOrder.isPaid ? runningTotal + currentOrder.amountTaka : runningTotal),
  0
);
console.log("Ek pass-e total:", singlePassTotal);

// ---- OUTPUT ----
// Paid order gulo: 2
// Paid total taka: 800
// Ek pass-e total: 800

// ---- UTTOR (short answer) ----
// Chain = porte sohoj kintu protita step ek bar loop chalay; filter age rakho.
