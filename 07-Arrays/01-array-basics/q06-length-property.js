/* =============================================================
   07-Arrays / 01-array-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// Print an array's length, then push and pop one item and print the length again
// to show that length updates automatically.

// ---- BEKKHA (Bangla) ----
// length holo array-er ekta live property - eta count kore na, eta store kore rakhe
// "shob theke boro index + 1" ei value ta.
// push() korle length nije bere jay, pop() korle nije kome jay, tumi hate set korte hoy na.
// Trap: length mane "element sonkha" noy, mane "highest index + 1".
// Tai hole (fanka jayga) thakleo length boro dekhabe - eta porer question-e dekhbo.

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

// ---- UTTOR (short answer) ----
// length nije nije update hoy push/pop-e.
// length mane "boro index + 1", element count nishchit noy.
