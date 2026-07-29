/* =============================================================
   05-Loops / 01-for-loop / Q16
   ============================================================= */

// ---- QUESTION ----
// What is the difference between using `let` and `var` as the loop counter?

// ---- BEKKHA (Bangla) ----
// let prottek iteration-e NOTUN binding banay — tai prottek callback nijer
// alada value mone rakhe.
// var puro function-e EKTA-i variable banay — sob callback eki variable dekhe,
// ar loop sesh hoar por tar value 3.
// Ei parthokko sudhu tokhon dhora pore jokhon callback (setTimeout) use kori.

// ---- CODE ----
console.log("var diye:");
for (var varCounter = 0; varCounter < 3; varCounter++) {
  setTimeout(function () {
    console.log("  varCounter =", varCounter);
  }, 0);
}

setTimeout(function () {
  console.log("let diye:");
  for (let letCounter = 0; letCounter < 3; letCounter++) {
    setTimeout(function () {
      console.log("  letCounter =", letCounter);
    }, 0);
  }
}, 20);

// ---- OUTPUT ----
// var diye:
//   varCounter = 3
//   varCounter = 3
//   varCounter = 3
// let diye:
//   letCounter = 0
//   letCounter = 1
//   letCounter = 2

// ---- UTTOR (short answer) ----
// let = prottek iteration-e notun binding. var = ekta-i, tai sob 3 dey.
// Loop-e sob somoy let use koro.
