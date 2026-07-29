/* =============================================================
   06-Functions / 04-scope-and-closure / Q17
   ============================================================= */

// ---- QUESTION ----
// How did developers fix the var loop closure bug using an IIFE before let existed?

// ---- BEKKHA (Bangla) ----
// IIFE (Immediately Invoked Function Expression) protita iteration e ekta notun function scope toiri kore.
// Current index ta argument hisebe pathiye dile oi scope e ekta copy toiri hoy, ar closure sei copy dhore rakhe.
// Tai shob callback nijer nijer value pay, var thakleo.
// Common bug: IIFE e index parameter hisebe pass korte bhule jaowa - tokhon abar shared var i use hoy, fix kaj kore na.
// Aajkal let use kora onek porishkar, IIFE trick ta purano code bujhte lagbe.

// ---- CODE ----
const iifeCallbackList = [];

for (var loopIndex = 0; loopIndex < 3; loopIndex++) {
  (function (capturedIndex) {
    iifeCallbackList.push(function reportIndex() {
      return capturedIndex;
    });
  })(loopIndex);
}

console.log("iife callback 0 ->", iifeCallbackList[0]());
console.log("iife callback 1 ->", iifeCallbackList[1]());
console.log("iife callback 2 ->", iifeCallbackList[2]());

const wrongIifeCallbackList = [];

for (var wrongIndex = 0; wrongIndex < 3; wrongIndex++) {
  (function () {
    wrongIifeCallbackList.push(function reportIndex() {
      return wrongIndex;
    });
  })();
}

console.log("forgot to pass the argument ->", wrongIifeCallbackList[0](), wrongIifeCallbackList[1]());

const userNameList = ["Soumya", "Rahul", "Priya"];
const iifeGreeterList = [];

for (var userIndex = 0; userIndex < userNameList.length; userIndex++) {
  (function (capturedName) {
    iifeGreeterList.push(function greet() {
      return "Hello, " + capturedName;
    });
  })(userNameList[userIndex]);
}

console.log("iife greeter 0 ->", iifeGreeterList[0]());
console.log("iife greeter 2 ->", iifeGreeterList[2]());

// ---- OUTPUT ----
// iife callback 0 -> 0
// iife callback 1 -> 1
// iife callback 2 -> 2
// forgot to pass the argument -> 3 3
// iife greeter 0 -> Hello, Soumya
// iife greeter 2 -> Hello, Priya

// ---- UTTOR (short answer) ----
// IIFE protita iteration e notun scope kore index er copy rakhe, tai var thakleo closure thik value dhore.
// Argument pass korte bhulle fix kaj kore na.
