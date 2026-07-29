/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q06
   ============================================================= */

// ---- QUESTION ----
// Besides console.log, which other console methods exist and when would you use
// console.info, console.warn, console.error and console.count?

// ---- EXPLANATION ----
// console.log is for a plain message. info is almost the same as log. warn
// is a yellow warning, error is a red error message. Keep in mind: warn and
// error don't go to stdout, they go to stderr -- so redirecting to a file
// treats them differently. console.count keeps its own count of how many
// times that label was hit, which is great for debugging.

// ---- CODE ----
const loginAttemptCount = 3;

console.log("plain log: user opened the app");
console.info("info: build number is 42");
console.warn("warn: password will expire soon");
console.error("error: login failed " + loginAttemptCount + " times");

function handleButtonClick() {
  console.count("buttonClicked");
}
handleButtonClick();
handleButtonClick();
handleButtonClick();

// ---- OUTPUT ----
// plain log: user opened the app
// info: build number is 42
// warn: password will expire soon        <- goes to stderr, not stdout
// error: login failed 3 times            <- goes to stderr, not stdout
// buttonClicked: 1
// buttonClicked: 2
// buttonClicked: 3

// ---- ANSWER ----
// log/info go to stdout, warn/error go to stderr, and count keeps its own
// tally of hits.
