/* =============================================================
   03-Operators / 04-logical-and-others / Q14
   ============================================================= */

// ---- QUESTION ----
// How do the bitwise operators & (AND), | (OR) and ^ (XOR) work?

// ---- EXPLANATION ----
// Bitwise operators convert both operands to 32-bit signed integers and combine
// them bit by bit, then convert the result back to a normal JS number.
// & keeps a bit only when both inputs have it set, | keeps a bit when either
// input has it set, and ^ (XOR) keeps a bit only when the inputs DISAGREE on it.
// They are unrelated to && and || - those work on whole values and short-circuit,
// while these work on individual bits and always evaluate both sides.
// Common real uses: permission flag masks, and x ^ y ^ x tricks to swap values.

// ---- CODE ----
console.log("6 & 3 :", 6 & 3, " (0110 & 0011)");
console.log("6 | 3 :", 6 | 3, " (0110 | 0011)");
console.log("6 ^ 3 :", 6 ^ 3, " (0110 ^ 0011)");

// Permission flags packed into one integer.
const READ = 1;   // 0001
const WRITE = 2;  // 0010
const EXECUTE = 4; // 0100

const userPermissions = READ | WRITE; // 0011
console.log("permissions bits:", userPermissions.toString(2).padStart(4, "0"));
console.log("can read?   :", (userPermissions & READ) !== 0);
console.log("can execute?:", (userPermissions & EXECUTE) !== 0);

const permissionsWithExecute = userPermissions | EXECUTE;
console.log("added execute:", permissionsWithExecute.toString(2).padStart(4, "0"));

// XOR toggles bits - running it twice restores the original.
let toggleFlags = 0b0101;
toggleFlags ^= 0b0011;
console.log("after first xor :", toggleFlags.toString(2).padStart(4, "0"));
toggleFlags ^= 0b0011;
console.log("after second xor:", toggleFlags.toString(2).padStart(4, "0"));

// ---- OUTPUT ----
// 6 & 3 : 2  (0110 & 0011)
// 6 | 3 : 7  (0110 | 0011)
// 6 ^ 3 : 5  (0110 ^ 0011)
// permissions bits: 0011
// can read?   : true
// can execute?: false
// added execute: 0111
// after first xor : 0110
// after second xor: 0101

// ---- ANSWER ----
// & keeps bits set in both operands, | keeps bits set in either, ^ keeps bits
// where they differ - all work on the 32-bit integer view of the numbers.
