/* =============================================================
   05-Loops / 04-break-continue / Q09
   ============================================================= */

// ---- QUESTION ----
// How do `some()` and `every()` short-circuit like break?

// ---- BEKKHA (Bangla) ----
// some()  -> prothom bar true pele-i theme jay (baki element dekhe na)
// every() -> prothom bar false pele-i theme jay
// Niche counter diye proman kora holo koyta element asole dekha holo.

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];

let someCheckCount = 0;
const hasBigNumber = numberList.some(function (currentNumber) {
  someCheckCount++;
  return currentNumber > 2;
});

let everyCheckCount = 0;
const allPositive = numberList.every(function (currentNumber) {
  everyCheckCount++;
  return currentNumber > 3;
});

console.log("some result:", hasBigNumber, "| koyta check korlo:", someCheckCount);
console.log("every result:", allPositive, "| koyta check korlo:", everyCheckCount);

// ---- OUTPUT ----
// some result: true | koyta check korlo: 3
// every result: false | koyta check korlo: 1

// ---- UTTOR (short answer) ----
// some prothom true-te thame, every prothom false-e thame — break-er moto.
