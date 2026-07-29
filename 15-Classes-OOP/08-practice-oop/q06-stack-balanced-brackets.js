/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q06
   ============================================================= */

// ---- QUESTION ----
// How does a Stack solve the balanced brackets problem?

// ---- EXPLANATION ----
// Every opening bracket is pushed and every closing bracket must match whatever
// pops off the top, because brackets close in reverse order of opening.
// If the popped bracket is the wrong kind, or there was nothing to pop, the text
// is unbalanced immediately.
// The trap is only counting brackets -> "([)]" has equal counts of each pair yet
// is still wrong, and only the stack order catches that.

// ---- CODE ----
class BracketStack {
  #items = [];

  push(value) {
    this.#items.push(value);
  }

  pop() {
    return this.#items.pop();
  }

  isEmpty() {
    return this.#items.length === 0;
  }
}

const closingToOpening = { ")": "(", "]": "[", "}": "{" };

function isBalanced(sourceText) {
  const openStack = new BracketStack();
  for (const character of sourceText) {
    if (character === "(" || character === "[" || character === "{") {
      openStack.push(character);
    } else if (character in closingToOpening) {
      if (openStack.pop() !== closingToOpening[character]) {
        return false;
      }
    }
  }
  return openStack.isEmpty();
}

const samples = [
  "add(items[0], totals{a})",
  "([)]",
  "((()))",
  "(()",
  "no brackets here",
  ")(",
];

for (const sample of samples) {
  console.log("balanced?", isBalanced(sample), "<-", sample);
}

// ---- OUTPUT ----

// ---- ANSWER ----
// Push every opener and make each closer match the popped top, then require the
// stack to be empty at the end.
