/* =============================================================
   05-Loops / 07-array-loop-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// When should you NOT use reduce?

// ---- BEKKHA (Bangla) ----
// reduce powerful, kintu porar jonno kothin. Jodi kaj-ta map / filter /
// find / some diye ek line-e hoy, tahole reduce use kora over-engineering.
// Ar spread diye array ba object accumulate korle O(n^2) hoye jay.
// Niyom: reduce shudhu tokhon jokhon SOTTI ekta value-te chapte hobe
// (sum, max, group), na hole naam-wala method use koro.

// ---- CODE ----
const numberList = [4, 9, 2, 7];

// Kharap: reduce diye filter
const evenViaReduce = numberList.reduce((collected, currentNumber) => {
  return currentNumber % 2 === 0 ? [...collected, currentNumber] : collected;
}, []);

// Bhalo: filter-i to ache
const evenViaFilter = numberList.filter((currentNumber) => currentNumber % 2 === 0);

console.log("reduce diye:", evenViaReduce);
console.log("filter diye:", evenViaFilter);

// reduce sotti dorkar: ekta value chai
const maximumNumber = numberList.reduce((best, cur) => (cur > best ? cur : best), numberList[0]);
console.log("Reduce-er sothik use, max:", maximumNumber);

// ---- OUTPUT ----
// reduce diye: [ 4, 2 ]
// filter diye: [ 4, 2 ]
// Reduce-er sothik use, max: 9

// ---- UTTOR (short answer) ----
// Naam-wala method (map/filter/find) thakle setai use koro; reduce shudhu
// ekta value-te chapar jonno.
