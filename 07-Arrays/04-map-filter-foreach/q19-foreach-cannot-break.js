/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q19
   ============================================================= */

// ---- QUESTION ----
// Can you stop a forEach() loop early using break or return?

// ---- BEKKHA (Bangla) ----
// break lekha jay na - syntax error dey, karon callback-ta alada function.
// return likhle shudhu OI iteration-ta sesh hoy, loop-ta cholte-i thake.
// Age thamate chao -> for-of loop use koro (break kaj kore), ba some()/every().
// Niche dekho return dile-o baki element-gulo visit hoy.

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];
let visitCount = 0;

numberList.forEach(function (currentNumber) {
  visitCount = visitCount + 1;
  if (currentNumber === 3) {
    console.log("3 pelam, return korlam");
    return;
  }
  console.log("processing ->", currentNumber);
});
console.log("koto bar callback cholechhe ->", visitCount);

for (const currentNumber of numberList) {
  if (currentNumber === 3) {
    console.log("for-of theke break korlam at ->", currentNumber);
    break;
  }
}

// ---- OUTPUT ----
// processing -> 1
// processing -> 2
// 3 pelam, return korlam
// processing -> 4
// processing -> 5
// koto bar callback cholechhe -> 5
// for-of theke break korlam at -> 3

// ---- UTTOR (short answer) ----
// forEach() thamano jay na; return shudhu ek iteration skip kore, break-er jonno for-of lagbe.
