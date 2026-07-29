/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q06
   ============================================================= */

// ---- QUESTION ----
// Besides console.log, which other console methods exist and when would you use
// console.info, console.warn, console.error and console.count?

// ---- BEKKHA (Bangla) ----
// console.log holo saadharon message. info prai log-er motoi. warn holo
// holud sabdhanbani, error holo laal bhul-barta. Mone rakhte hobe: warn ar
// error stdout-e jay na, stderr-e jay -- tai file-e redirect korle alada hoy.
// console.count nijei ginte thake koto bar sei label-ta hit holo, debug-e daroon.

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
// warn: password will expire soon
// error: login failed 3 times
// buttonClicked: 1
// buttonClicked: 2
// buttonClicked: 3

// ---- UTTOR (short answer) ----
// log/info stdout-e jay, warn/error stderr-e jay, ar count nijei hit-er
// sonkha rakhe.
