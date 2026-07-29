/* =============================================================
   05-Loops / 03-do-while-loop / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you keep asking for a value until the value is valid?

// ---- EXPLANATION ----
// Input validation is the classic do-while shape: you must ask once before you
// have anything to check, then keep asking while the answer is still invalid.
// In a browser this would be prompt(); here a fixed array of pretend answers is
// read one by one so the program stays deterministic and runs in Node.
// The loop also stops when the supply of answers runs out, so it can never spin
// forever on bad data.

// ---- CODE ----
const simulatedAnswerList = ["", "abc", "-5", "42"];
let answerIndex = 0;
let currentAnswer;
let parsedAge;
let isValidAge = false;

do {
  currentAnswer = simulatedAnswerList[answerIndex];
  answerIndex++;

  parsedAge = Number(currentAnswer);
  isValidAge = currentAnswer.trim() !== "" && Number.isInteger(parsedAge) && parsedAge > 0;

  console.log("received:", JSON.stringify(currentAnswer), "valid:", isValidAge);
} while (!isValidAge && answerIndex < simulatedAnswerList.length);

if (isValidAge) {
  console.log("accepted age:", parsedAge);
} else {
  console.log("no valid age was supplied");
}

// ---- OUTPUT ----
// received: "" valid: false
// received: "abc" valid: false
// received: "-5" valid: false
// received: "42" valid: true
// accepted age: 42

// ---- ANSWER ----
// Read the value inside the do block, check it, and repeat while the check
// fails — with a bound on the attempts so the loop always ends.
