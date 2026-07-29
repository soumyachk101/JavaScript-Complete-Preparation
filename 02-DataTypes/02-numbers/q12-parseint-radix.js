/* =============================================================
   02-DataTypes / 02-numbers / Q12
   ============================================================= */

// ---- QUESTION ----
// Why should you always pass the radix argument to parseInt?

// ---- EXPLANATION ----
// The radix is the number base to read the string in. Without it, parseInt
// guesses: a leading "0x" means hexadecimal, everything else means decimal in
// modern engines - but older ones treated a leading zero as octal.
// Passing 10 removes all doubt, and it is the reason ["1","2","3"].map(parseInt)
// misbehaves: map passes the index as the radix.

// ---- CODE ----
console.log('parseInt("0x1F") :', parseInt("0x1F"));
console.log('parseInt("0x1F", 16):', parseInt("0x1F", 16));
console.log('parseInt("1F", 16):', parseInt("1F", 16));
console.log('parseInt("101", 2):', parseInt("101", 2));

// The classic map trap:
console.log("map(parseInt):", ["1", "2", "3"].map(parseInt));
console.log("map(Number)  :", ["1", "2", "3"].map(Number));

// ---- OUTPUT ----
// parseInt("0x1F") : 31
// parseInt("0x1F", 16): 31
// parseInt("1F", 16): 31
// parseInt("101", 2): 5
// map(parseInt): [ 1, NaN, NaN ]
// map(Number)  : [ 1, 2, 3 ]

// ---- ANSWER ----
// The radix fixes the base explicitly; without it map(parseInt) passes the
// index as the radix and produces NaN.
