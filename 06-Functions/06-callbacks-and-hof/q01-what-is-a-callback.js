/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a callback function in JavaScript, and how do you pass one function into another function?

// ---- EXPLANATION ----
// A callback is a function that is passed as an argument to another function,
// and that outer function calls it whenever it's convenient.
// In JavaScript, functions are first-class values, so they can be passed like a number or string.
// Why it's needed: the outer function decides "when" the work runs, we just say "what should happen".
// Common bug: adding parentheses () when passing the callback makes the
// function run immediately, and its return value (usually undefined) gets
// passed instead - then a "callbackFunction is not a function" error appears.

// ---- CODE ----
function greetUser(userName, formatterCallback) {
  const rawMessage = "hello " + userName;
  console.log("inside greetUser, raw message is:", rawMessage);
  const finalMessage = formatterCallback(rawMessage);
  return finalMessage;
}

function shoutFormatter(inputText) {
  console.log("shoutFormatter got:", inputText);
  return inputText.toUpperCase() + "!";
}

const shoutedGreeting = greetUser("soumya", shoutFormatter);
console.log("result:", shoutedGreeting);

// anonymous arrow function passed inline as a callback
const politeGreeting = greetUser("rahim", (inputText) => "Dear " + inputText);
console.log("result:", politeGreeting);

// ---- OUTPUT ----
// inside greetUser, raw message is: hello soumya
// shoutFormatter got: hello soumya
// result: HELLO SOUMYA!
// inside greetUser, raw message is: hello rahim
// result: Dear hello rahim

// ---- ANSWER ----
// A callback is a function passed as an argument, which the outer function calls later.
// Pass the name, not with parentheses () - otherwise the function runs immediately.
