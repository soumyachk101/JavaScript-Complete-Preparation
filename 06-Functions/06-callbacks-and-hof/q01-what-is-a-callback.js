/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a callback function in JavaScript, and how do you pass one function into another function?

// ---- BEKKHA (Bangla) ----
// Callback mane holo ekta function jeta onno function er argument hisebe pathano hoy,
// ar oi outer function nijer subidha moto seta call kore.
// JavaScript e function first-class value, tai number ba string er moto pathano jay.
// Keno dorkar: kaj ta "kokhon" cholbe seta outer function thik korbe, amra sudhu "ki hobe" bolbo.
// Common bug: callback pathanor somoy paren () lagiye dile function ta ekhoni run hoye jay
// ar tar return value (prai undefined) pathano hoy - tokhon "callbackFunction is not a function" error ase.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Callback holo argument hisebe pathano function, jeta outer function pore call kore.
// Naam pathabe, paren () noy - naile function ekhoni cholbe.
