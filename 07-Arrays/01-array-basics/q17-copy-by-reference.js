/* =============================================================
   07-Arrays / 01-array-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// Assign one array to a second variable, push into the second variable, and show
// that both variables see the change because they share the same array.

// ---- BEKKHA (Bangla) ----
// Array ekta object, ar object variable-e value noy - memory reference thake.
// Tai originalList-ke backupList-e assign korle notun array toiri hoy na,
// duijon-i ek-i array-ke point kore.
// Ek jaygay push korle onno jaygay-o dekha jay, ar === comparison true dey.
// Trap: naam "backup" dile-o eta backup noy - real backup korte slice()/spread lagbe.
// Ei bug function argument-e array pass korar shomoy shob theke beshi hoy.

// ---- CODE ----
const originalList = ["milk", "egg"];
const backupList = originalList;

backupList.push("bread");

console.log("originalList ->", originalList);
console.log("backupList ->", backupList);
console.log("same reference ->", originalList === backupList);
console.log("original length ->", originalList.length);

function addFreeGift(itemList) {
  itemList.push("free-gift");
}
addFreeGift(originalList);
console.log("after function call originalList ->", originalList);
console.log("after function call backupList ->", backupList);

// ---- OUTPUT ----
// originalList -> [ 'milk', 'egg', 'bread' ]
// backupList -> [ 'milk', 'egg', 'bread' ]
// same reference -> true
// original length -> 3
// after function call originalList -> [ 'milk', 'egg', 'bread', 'free-gift' ]
// after function call backupList -> [ 'milk', 'egg', 'bread', 'free-gift' ]

// ---- UTTOR (short answer) ----
// Array assign korle reference copy hoy, data noy.
// Tai ek jaygay change korle shob jaygay dekha jay.
