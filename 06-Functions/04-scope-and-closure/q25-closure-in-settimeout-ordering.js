/* =============================================================
   06-Functions / 04-scope-and-closure / Q25
   ============================================================= */

// ---- QUESTION ----
// In a loop with setTimeout, what does each callback print and why does all async output come after every synchronous line?

// ---- BEKKHA (Bangla) ----
// setTimeout er callback sathe sathe chole na - se task queue te jay, ar shob sync code ses hole tarpor chole.
// Tai 0ms delay dileo output shob sync log er PORE ashe - eta event loop er niyom.
// Loop e var thakle shob callback ekta i variable share kore, tai deri kore cholar somoy sobai final value (3) dekhe.
// let dile protita iteration er alada binding thake, tai 0, 1, 2 thik moto ashe.
// Common bug: "delay 0 mane sathe sathe" bhaba, ar var loop e index pathiye shob callback e same value pawa.

// ---- CODE ----
console.log("script start");

for (var varLoopIndex = 0; varLoopIndex < 3; varLoopIndex++) {
  setTimeout(function varTimer() {
    console.log("var loop timer sees index ->", varLoopIndex);
  }, 0);
}

for (let letLoopIndex = 0; letLoopIndex < 3; letLoopIndex++) {
  setTimeout(function letTimer() {
    console.log("let loop timer sees index ->", letLoopIndex);
  }, 0);
}

function scheduleGreeting(userName) {
  setTimeout(function greetLater() {
    console.log("closure remembered userName ->", userName);
  }, 0);
  console.log("scheduled greeting for ->", userName);
}

scheduleGreeting("Soumya");
console.log("script end");

// ---- OUTPUT ----
// script start
// scheduled greeting for -> Soumya
// script end
// var loop timer sees index -> 3
// var loop timer sees index -> 3
// var loop timer sees index -> 3
// let loop timer sees index -> 0
// let loop timer sees index -> 1
// let loop timer sees index -> 2
// closure remembered userName -> Soumya

// ---- UTTOR (short answer) ----
// Sob sync line age chole, tarpor setTimeout callback gulo - ar var loop e sobai 3 dekhe, let loop e 0/1/2.
