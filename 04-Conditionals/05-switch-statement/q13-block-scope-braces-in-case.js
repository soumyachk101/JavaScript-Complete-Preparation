/* =============================================================
   04-Conditionals / 05-switch-statement / Q13
   ============================================================= */

// ---- QUESTION ----
// Why do two different cases that both declare `let` with the same name cause a
// SyntaxError, and how do braces { } around a case body fix it?

// ---- EXPLANATION ----
// The entire switch block shares one single block scope, each case isn't its own scope.
// So declaring `let` with the same name in two different cases causes an "already been declared" error.
// This is a parse-time SyntaxError, a normal try/catch can't catch it.
// Below, the bad code is run as a string with eval() so the rest of the file still runs cleanly.
// Fix: wrap the case's body in { }, then each case gets its own scope.

// ---- CODE ----
const badSwitchCode = [
  'switch ("a") {',
  '  case "a":',
  '    let messageText = "first";',
  '    break;',
  '  case "b":',
  '    let messageText = "second";',
  '    break;',
  '}'
].join("\n");

try {
  eval(badSwitchCode);
} catch (caughtError) {
  console.log("the bad code didn't run");
  console.log("error name:", caughtError.name);
}

// Right way: give each case's body its own scope with { }
const selectedCase = "b";
switch (selectedCase) {
  case "a": {
    let messageText = "messageText from the first block";
    console.log("case a ->", messageText);
    break;
  }
  case "b": {
    let messageText = "messageText from the second block";
    console.log("case b ->", messageText);
    break;
  }
}
console.log("with braces, the two lets get separate scopes");

// ---- OUTPUT ----
// the bad code didn't run
// error name: SyntaxError
// case b -> messageText from the second block
// with braces, the two lets get separate scopes

// ---- ANSWER ----
// The whole switch is one block scope, so two lets with the same name -> SyntaxError.
// Wrapping each case's body in { } gives each case its own scope.
