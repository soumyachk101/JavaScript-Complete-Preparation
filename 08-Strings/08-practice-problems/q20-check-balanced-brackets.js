/* =============================================================
   08-Strings / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether the brackets (), [] and {} inside a
// string are balanced and correctly nested.

// ---- EXPLANATION ----
// Walk the string once with a stack. Push every opening bracket; on a closing
// bracket, pop the stack and check that the popped opener is its partner.
// A pairs object maps each closing bracket back to its opening bracket, so the
// match test is a single comparison.
// Trap 1: a closing bracket arriving while the stack is empty means there was
// no opener at all — return false immediately instead of popping undefined.
// Trap 2: reaching the end is not enough. A leftover non-empty stack means
// some opener was never closed, so the final answer is stack.length === 0.

// ---- CODE ----
function checkBalancedBrackets(inputText) {
  const closingToOpening = { ")": "(", "]": "[", "}": "{" };
  const openingBrackets = ["(", "[", "{"];
  const bracketStack = [];

  for (const currentCharacter of inputText) {
    if (openingBrackets.includes(currentCharacter)) {
      bracketStack.push(currentCharacter);
    } else if (currentCharacter in closingToOpening) {
      if (bracketStack.length === 0) {
        return false;
      }
      if (bracketStack.pop() !== closingToOpening[currentCharacter]) {
        return false;
      }
    }
  }
  return bracketStack.length === 0;
}

console.log("Test 1:", checkBalancedBrackets("function run() { return [1, 2]; }"));
console.log("Test 2:", checkBalancedBrackets("if (list[0} === 1) {}"));
console.log("Test 3:", checkBalancedBrackets("const total = (5 + 3;"));

// ---- OUTPUT ----
// Test 1: true
// Test 2: false
// Test 3: false

// ---- ANSWER ----
// Push openers, pop and match on closers, and require an empty stack at the end.
// Both an early closer and a leftover opener must return false.
