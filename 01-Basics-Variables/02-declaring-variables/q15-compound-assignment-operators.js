/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q15
   ============================================================= */

// ---- QUESTION ----
// What do the compound assignment operators (+=, -=, *=, /=) actually do?

// ---- EXPLANATION ----
// They are shorthand: totalPrice += 50 means totalPrice = totalPrice + 50.
// The whole right-hand side is evaluated first, so score *= 2 + 3 multiplies
// by 5, not by 2 and then adds 3.
// With strings, += joins text instead of adding numbers, which is the source
// of a lot of "why is my total 1020 instead of 30" bugs.

// ---- CODE ----
let totalPrice = 100;
totalPrice += 50;
console.log("after +=50:", totalPrice);

totalPrice -= 30;
console.log("after -=30:", totalPrice);

let score = 4;
score *= 2 + 3;                   // score = score * 5
console.log("after *= 2 + 3:", score);

let greetingText = "Hello";
greetingText += " Soumya";
console.log("string +=:", greetingText);

let numberAsText = "10";
numberAsText += 20;               // string join, not addition
console.log("string + number:", numberAsText, "| type:", typeof numberAsText);

// ---- OUTPUT ----
// after +=50: 150
// after -=30: 120
// after *= 2 + 3: 20
// string +=: Hello Soumya
// string + number: 1020 | type: string

// ---- ANSWER ----
// x += y is x = x + y. The right side is evaluated first, and with strings +=
// concatenates instead of adding.
