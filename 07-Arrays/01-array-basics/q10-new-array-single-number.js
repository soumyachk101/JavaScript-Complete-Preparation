/* =============================================================
   07-Arrays / 01-array-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// Create an array with new Array(3) and show that its length is 3 but it contains
// no real elements at all.

// ---- BEKKHA (Bangla) ----
// new Array(3) mane "3 ta element wala array" noy - eta mane "length 3 wala khali array".
// Bhitore kono index nei, shudhu length property 3 set kora ache - eke bole holes.
// Node console-e eta dekhay [ <3 empty items> ], mane fanka jayga.
// Trap: emptySlots[0] chaile undefined pabe, kintu 0 index asole exist-i kore na -
// proman: Object.keys() khali array dey, ar forEach kono bar-o chole na.
// Tai length 3 dekhe bhabbe na je 3 ta value ache.

// ---- CODE ----
const emptySlots = new Array(3);

console.log("emptySlots ->", emptySlots);
console.log("length ->", emptySlots.length);
console.log("emptySlots[0] ->", emptySlots[0]);
console.log("has index 0 ->", 0 in emptySlots);
console.log("real keys ->", Object.keys(emptySlots));

let visitCount = 0;
emptySlots.forEach(function countVisit() {
  visitCount = visitCount + 1;
});
console.log("forEach ran times ->", visitCount);

// ---- OUTPUT ----
// emptySlots -> [ <3 empty items> ]
// length -> 3
// emptySlots[0] -> undefined
// has index 0 -> false
// real keys -> []
// forEach ran times -> 0

// ---- UTTOR (short answer) ----
// new Array(3) shudhu length 3 banay, kono element banay na.
// forEach oi hole gulo skip kore.
