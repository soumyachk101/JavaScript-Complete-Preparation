/* =============================================================
   05-Loops / 02-while-loop / Q22  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Practice: check whether the brackets in a string are balanced, using a while
// loop and an array as a stack.

// ---- EXPLANATION ----
// Read the string one character at a time with an index pointer. Push every
// opening bracket onto a stack; on a closing bracket, pop the stack and check
// that the popped opener is the matching one.
// The string is balanced only if every closer matched and the stack is empty at
// the end — leftovers mean an opener was never closed.
// A mismatch can be spotted before the end of the string, so the loop condition
// carries a second flag that stops the scan early.

// ---- CODE ----
function bracketsAreBalanced(inputText) {
  const openerStack = [];
  const closerToOpener = { ")": "(", "]": "[", "}": "{" };
  let pointerIndex = 0;
  let stillValid = true;

  while (pointerIndex < inputText.length && stillValid === true) {
    const currentCharacter = inputText[pointerIndex];

    if (currentCharacter === "(" || currentCharacter === "[" || currentCharacter === "{") {
      openerStack.push(currentCharacter);
    } else if (closerToOpener[currentCharacter] !== undefined) {
      const lastOpener = openerStack.pop();
      if (lastOpener !== closerToOpener[currentCharacter]) {
        stillValid = false;
      }
    }

    pointerIndex++;
  }

  return stillValid === true && openerStack.length === 0;
}

const testCases = ["(a[b]{c})", "([)]", "((", "text without brackets", "{[()]}"];
let testIndex = 0;
while (testIndex < testCases.length) {
  console.log(JSON.stringify(testCases[testIndex]), "->", bracketsAreBalanced(testCases[testIndex]));
  testIndex++;
}

// ---- OUTPUT ----
// "(a[b]{c})" -> true
// "([)]" -> false
// "((" -> false
// "text without brackets" -> true
// "{[()]}" -> true

// ---- ANSWER ----
// Push openers on a stack and pop on each closer; the string is balanced when
// every pop matches and the stack is empty once the loop ends.
