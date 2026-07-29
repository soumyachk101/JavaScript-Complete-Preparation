/* =============================================================
   07-Arrays / 01-array-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// Increase an array's length property and also assign to a far index, then show
// that both actions only create empty holes, not real undefined values.

// ---- BEKKHA (Bangla) ----
// length boro set korle notun element toiri hoy na - shudhu khali jayga (hole) toiri hoy.
// Same jinis hoy jokhon tumi door-er index-e value boshao, jemon index 6,
// tokhon majh-er index gulo hole hoye jay ar length automatic bere jay.
// Trap: console-e <n empty items> dekhle bujhbe oi index gulo asole nei.
// map/forEach ei hole gulo skip kore, kintu for loop kore na - dui rokom result pabe.

// ---- CODE ----
const scoreList = [10, 20];
scoreList.length = 4;
console.log("after length = 4 ->", scoreList, "| length ->", scoreList.length);

scoreList[6] = 99;
console.log("after index 6 set ->", scoreList, "| length ->", scoreList.length);
console.log("has index 3 ->", 3 in scoreList);
console.log("real keys ->", Object.keys(scoreList));

let forEachCount = 0;
scoreList.forEach(function countReal() {
  forEachCount = forEachCount + 1;
});
console.log("forEach visited ->", forEachCount, "out of length", scoreList.length);

// ---- OUTPUT ----
// after length = 4 -> [ 10, 20, <2 empty items> ] | length -> 4
// after index 6 set -> [ 10, 20, <4 empty items>, 99 ] | length -> 7
// has index 3 -> false
// real keys -> [ '0', '1', '6' ]
// forEach visited -> 3 out of length 7

// ---- UTTOR (short answer) ----
// length barale ba door index-e likhle shudhu hole toiri hoy.
// forEach hole skip kore, tai visited count length-er cheye kom.
