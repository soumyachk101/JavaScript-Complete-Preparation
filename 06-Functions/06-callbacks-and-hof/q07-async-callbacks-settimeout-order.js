/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q07
   ============================================================= */

// ---- QUESTION ----
// What is an asynchronous callback, and why does a setTimeout callback with 0 ms still run after all the synchronous code?

// ---- BEKKHA (Bangla) ----
// setTimeout er callback event loop er task queue te jay, ekhoni chole na.
// Call stack fanka na hoya porjonto queue theke kichu neoa hoy na - tai 0ms diyeo
// callback ta sob synchronous line er PORE chole.
// Delay mane "eto ms er age chalabo na", "thik eto ms e chalabo" noy.
// Common bug: setTimeout er por e variable read kore mone kora value ese geche -
// oi somoy value ekhono purono thake.

// ---- CODE ----
console.log("1 - script start");

setTimeout(function timerZero() {
  console.log("4 - setTimeout with 0 ms fired");
}, 0);

setTimeout(function timerHundred() {
  console.log("5 - setTimeout with 100 ms fired");
  console.log("6 - fetchedUserName is now:", fetchedUserName);
}, 100);

let fetchedUserName = "not loaded yet";

setTimeout(() => {
  fetchedUserName = "Soumya";
}, 50);

console.log("2 - synchronous work is still running");
console.log("3 - fetchedUserName right now:", fetchedUserName);

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// setTimeout callback async - sob sync code sesh hole tarpor chole, 0ms holeo.
// Delay = minimum wait, exact time noy.
