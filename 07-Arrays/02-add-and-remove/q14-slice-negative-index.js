/* =============================================================
   07-Arrays / 02-add-and-remove / Q14
   ============================================================= */

// ---- QUESTION ----
// Use negative indexes with slice() to grab the last two scores, the last score,
// and everything except the last score.

// ---- BEKKHA (Bangla) ----
// slice()-e negative index sesh theke gona hoy: -1 sesh item, -2 tar age-r ta.
// slice(-2) mane sesh 2 ta item - length jana lagbe na, khub sohoj.
// slice(0, -1) mane sesh er ek ta bad diye baki sob - "chop the last one" pattern.
// Trap: slice(-1, -2) khali array dey, karon start end er por-e pore jachhe.
// Sob khetre-i original array unchanged thake, slice kokhono mutate kore na.

// ---- CODE ----
const scoreList = [55, 62, 78, 90, 41];
console.log("Original scoreList ->", scoreList);

console.log("Last two scores slice(-2) ->", scoreList.slice(-2));
console.log("Last score slice(-1) ->", scoreList.slice(-1));
console.log("All except last slice(0, -1) ->", scoreList.slice(0, -1));
console.log("Middle chunk slice(-4, -1) ->", scoreList.slice(-4, -1));
console.log("Backwards range slice(-1, -2) ->", scoreList.slice(-1, -2));

console.log("Original still ->", scoreList);

// ---- OUTPUT ----
// Original scoreList -> [ 55, 62, 78, 90, 41 ]
// Last two scores slice(-2) -> [ 90, 41 ]
// Last score slice(-1) -> [ 41 ]
// All except last slice(0, -1) -> [ 55, 62, 78, 90 ]
// Middle chunk slice(-4, -1) -> [ 62, 78, 90 ]
// Backwards range slice(-1, -2) -> []
// Original still -> [ 55, 62, 78, 90, 41 ]

// ---- UTTOR (short answer) ----
// Negative index sesh theke gona: slice(-2) sesh duita, slice(0,-1) sesh ta bad.
// Start end er por-e pore gele khali array pawa jay.
