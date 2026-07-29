/* =============================================================
   05-Loops / 01-for-loop / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you make a loop that skips numbers — for example, only even numbers?

// ---- EXPLANATION ----
// Two approaches:
//   1) use += 2 in the update (faster, direct)
//   2) increase by 1 but filter with an if inside the body
// Both give the same output. The first one runs fewer iterations.

// ---- CODE ----
console.log("Approach 1: step 2");
for (let evenNumber = 2; evenNumber <= 10; evenNumber += 2) {
  console.log("  even:", evenNumber);
}

console.log("Approach 2: filter with if");
for (let number = 1; number <= 10; number++) {
  if (number % 2 !== 0) continue;
  console.log("  even:", number);
}

// ---- OUTPUT ----
// Approach 1: step 2
//   even: 2 ... even: 10
// Approach 2: filter with if
//   even: 2 ... even: 10

// ---- ANSWER ----
// Use += 2 in the update, or filter inside with if/continue.
