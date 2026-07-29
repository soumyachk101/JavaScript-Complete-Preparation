/* =============================================================
   07-Arrays / 01-array-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// Print an array's length, then push and pop one item and print the length again
// to show that length updates automatically.

// ---- EXPLANATION ----
// length is a live property of the array - it doesn't count elements, it stores
// the value "highest index + 1".
// After push() the length increases automatically, after pop() it decreases automatically; you never set it by hand.
// Trap: length doesn't mean "number of elements", it means "highest index + 1".
// So even with holes (empty slots) in the array, length will still show a larger number - we'll see this in a later question.

// ---- CODE ----
const shoppingList = ["rice", "oil"];
console.log("start length ->", shoppingList.length);

shoppingList.push("salt");
console.log("after push ->", shoppingList, "| length ->", shoppingList.length);

const removedItem = shoppingList.pop();
console.log("popped item ->", removedItem);
console.log("after pop ->", shoppingList, "| length ->", shoppingList.length);

const highestIndex = shoppingList.length - 1;
console.log("highest index ->", highestIndex);

// ---- OUTPUT ----
// start length -> 2
// after push -> [ 'rice', 'oil', 'salt' ] | length -> 3
// popped item -> salt
// after pop -> [ 'rice', 'oil' ] | length -> 2
// highest index -> 1

// ---- ANSWER ----
// length updates automatically on push/pop.
// length means "highest index + 1", not a guaranteed element count.
