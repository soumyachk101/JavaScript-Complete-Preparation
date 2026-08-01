/* =============================================================
   03-Operators / 03-comparison / Q13
   ============================================================= */

// ---- QUESTION ----
// Why is [] == ![] true?

// ---- EXPLANATION ----
// ! has higher precedence than ==, so the right side is evaluated first: [] is
// truthy, therefore ![] is false.
// The comparison is now [] == false. == converts the array to a primitive with
// toString, giving "", and converts false to 0.
// "" then converts to 0, so 0 == 0 is true.
// Two separate coercions - object to primitive and boolean to number - line up
// by accident. This is the single best argument for always using ===.

// ---- CODE ----
console.log("step 1: Boolean([]) :", Boolean([]));
console.log("step 2: ![]         :", ![]);
console.log("step 3: [] == false :", [] == false);
console.log("step 4: [].toString():", JSON.stringify([].toString()));
console.log("step 5: Number('')  :", Number(""));
console.log("result: [] == ![]   :", [] == ![]);

// === never plays this game.
console.log("[] === ![]          :", [] === ![]);

// The same trick with other values.
console.log('"" == ![]           :', "" == ![]);
console.log("0 == ![]            :", 0 == ![]);
console.log("[0] == ![0]         :", [0] == ![0]);
console.log("({}) == !{}         :", {} == !{});

// ---- OUTPUT ----
// step 1: Boolean([]) : true
// step 2: ![]         : false
// step 3: [] == false : true
// step 4: [].toString(): ""
// step 5: Number('')  : 0
// result: [] == ![]   : true
// [] === ![]          : false
// "" == ![]           : true
// 0 == ![]            : true
// [0] == ![0]         : true
// ({}) == !{}         : false

// ---- ANSWER ----
// ![] is false, [] converts to "" then 0, and false converts to 0 - so the two
// coercions collide and == returns true.
