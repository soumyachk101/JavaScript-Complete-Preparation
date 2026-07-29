/* =============================================================
   05-Loops / 02-while-loop / Q12
   ============================================================= */

// ---- QUESTION ----
// What does while ((currentItem = itemList.pop()) !== undefined) do, and why
// does the assignment need its own extra pair of parentheses?

// ---- EXPLANATION ----
// An assignment in JavaScript is an expression: it stores the value and then
// evaluates to that same value, so it can be used directly inside a condition.
// The extra parentheses are required because comparison binds tighter than
// assignment. Without them the engine would read the line as
// currentItem = (itemList.pop() !== undefined), which stores true or false
// into the variable instead of the popped element.
// This pattern is handy for draining a list, but it is easy to misread, so use
// it only where the intent is obvious.

// ---- CODE ----
const itemList = ["pen", "book", "cup"];
let currentItem;

while ((currentItem = itemList.pop()) !== undefined) {
  console.log("popped:", currentItem, "| remaining:", itemList.length);
}

// The same loop written without the trick, which many teams prefer:
const secondList = ["pen", "book", "cup"];
while (secondList.length > 0) {
  const poppedItem = secondList.pop();
  console.log("plain version popped:", poppedItem);
}

// What happens when the parentheses are missing:
const thirdList = ["pen"];
const wrongResult = thirdList.pop() !== undefined;
console.log("without extra parens the variable holds:", wrongResult);

// ---- OUTPUT ----
// popped: cup | remaining: 2
// popped: book | remaining: 1
// popped: pen | remaining: 0
// plain version popped: cup
// plain version popped: book
// plain version popped: pen
// without extra parens the variable holds: true

// ---- ANSWER ----
// The loop pops one element per pass and stops when pop() returns undefined.
// The extra parentheses force the assignment to happen before the !== compare.
