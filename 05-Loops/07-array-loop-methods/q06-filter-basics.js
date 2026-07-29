/* =============================================================
   05-Loops / 07-array-loop-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// How does filter decide which elements to keep?

// ---- BEKKHA (Bangla) ----
// filter protita element-er jonno callback chalay ar callback-er return
// value-ke TRUTHY/FALSY hisebe dekhe. Truthy hole element rakhe, falsy
// hole bad dey. Trap: callback-e boolean return korte hobe — kono kichu
// return na korle sob falsy hoye khali array asbe. filter length komate
// pare, map pare na.

// ---- CODE ----
const numberList = [12, 7, 40, 3, 25];

const bigNumberList = numberList.filter((currentNumber) => currentNumber > 10);
const emptyList = numberList.filter((currentNumber) => {
  currentNumber > 10;             // return nei -> sob falsy
});

console.log("10 er boro:", bigNumberList);
console.log("Return bhule gele:", emptyList);
console.log("Original ache:", numberList);

// ---- OUTPUT ----
// 10 er boro: [ 12, 40, 25 ]
// Return bhule gele: []
// Original ache: [ 12, 7, 40, 3, 25 ]

// ---- UTTOR (short answer) ----
// filter = shorto sotti hole rakho. Callback theke boolean return korte bhulo na.
